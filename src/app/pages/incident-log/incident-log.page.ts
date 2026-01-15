import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonChip,
  IonButtons,
  IonSegment,
  IonSegmentButton,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonDatetime,
  IonModal,
  IonToggle,
  IonNote,
  IonBadge,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  addOutline,
  calendarOutline,
  timeOutline,
  warningOutline,
  documentTextOutline,
  chevronForwardOutline,
  checkmarkCircleOutline,
  alertCircleOutline,
  chatbubbleOutline,
  closeOutline,
  informationCircleOutline,
} from 'ionicons/icons';

type IncidentType =
  | 'fatality'
  | 'violence'
  | 'trauma'
  | 'pediatric'
  | 'suicide'
  | 'mass_casualty'
  | 'line_of_duty'
  | 'other';

type SeverityLevel = 'low' | 'moderate' | 'high' | 'critical';

interface Incident {
  id: string;
  date: string;
  time: string;
  type: IncidentType;
  severity: SeverityLevel;
  description: string;
  currentFeeling: string;
  requestFollowUp: boolean;
  status: 'logged' | 'reviewed' | 'follow_up_scheduled';
  createdAt: string;
}

interface IncidentForm {
  date: string;
  time: string;
  type: IncidentType | null;
  severity: SeverityLevel | null;
  description: string;
  currentFeeling: string;
  requestFollowUp: boolean;
}

@Component({
  selector: 'app-incident-log',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
    IonChip,
    IonButtons,
    IonSegment,
    IonSegmentButton,
    IonTextarea,
    IonSelect,
    IonSelectOption,
    IonDatetime,
    IonModal,
    IonToggle,
    IonNote,
    IonBadge,
  ],
  templateUrl: './incident-log.page.html',
  styleUrl: './incident-log.page.scss',
})
export class IncidentLogPage implements OnInit {
  selectedSegment: 'new' | 'history' = 'new';
  isDatePickerOpen = false;
  isTimePickerOpen = false;

  // Form validation state tracking
  formSubmitAttempted = false;
  fieldsTouched: { [key: string]: boolean } = {
    type: false,
    severity: false,
    description: false,
  };

  incidentTypes: { value: IncidentType; label: string }[] = [
    { value: 'fatality', label: 'Fatality' },
    { value: 'violence', label: 'Violence/Assault' },
    { value: 'trauma', label: 'Severe Trauma' },
    { value: 'pediatric', label: 'Pediatric Emergency' },
    { value: 'suicide', label: 'Suicide/Attempt' },
    { value: 'mass_casualty', label: 'Mass Casualty' },
    { value: 'line_of_duty', label: 'Line of Duty Injury' },
    { value: 'other', label: 'Other Critical Incident' },
  ];

  severityLevels: { value: SeverityLevel; label: string; description: string }[] = [
    { value: 'low', label: 'Low', description: 'Minimal personal impact' },
    { value: 'moderate', label: 'Moderate', description: 'Some distress experienced' },
    { value: 'high', label: 'High', description: 'Significant emotional impact' },
    { value: 'critical', label: 'Critical', description: 'Severe distress, need support' },
  ];

  form: IncidentForm = {
    date: new Date().toISOString(),
    time: new Date().toISOString(),
    type: null,
    severity: null,
    description: '',
    currentFeeling: '',
    requestFollowUp: false,
  };

  incidentHistory: Incident[] = [
    {
      id: '1',
      date: '2026-01-10',
      time: '14:30',
      type: 'trauma',
      severity: 'moderate',
      description: 'MVA with injuries, extrication required',
      currentFeeling: 'Processing the event, doing okay',
      requestFollowUp: false,
      status: 'reviewed',
      createdAt: '2026-01-10T15:00:00',
    },
    {
      id: '2',
      date: '2026-01-05',
      time: '22:15',
      type: 'pediatric',
      severity: 'high',
      description: 'Pediatric medical emergency, successful outcome',
      currentFeeling: 'Still thinking about it occasionally',
      requestFollowUp: true,
      status: 'follow_up_scheduled',
      createdAt: '2026-01-05T23:00:00',
    },
    {
      id: '3',
      date: '2025-12-28',
      time: '08:45',
      type: 'fatality',
      severity: 'moderate',
      description: 'Natural death, elderly patient',
      currentFeeling: 'At peace with it',
      requestFollowUp: false,
      status: 'reviewed',
      createdAt: '2025-12-28T09:30:00',
    },
  ];

  constructor(private router: Router) {
    addIcons({
      addOutline,
      calendarOutline,
      timeOutline,
      warningOutline,
      documentTextOutline,
      chevronForwardOutline,
      checkmarkCircleOutline,
      alertCircleOutline,
      chatbubbleOutline,
      closeOutline,
      informationCircleOutline,
    });
  }

  ngOnInit(): void {}

  // Field touch handler
  markFieldTouched(fieldName: string): void {
    this.fieldsTouched[fieldName] = true;
  }

  // Check if field has error (touched + invalid)
  hasFieldError(fieldName: string): boolean {
    if (!this.fieldsTouched[fieldName] && !this.formSubmitAttempted) {
      return false;
    }

    switch (fieldName) {
      case 'type':
        return !this.form.type;
      case 'severity':
        return !this.form.severity;
      case 'description':
        return !this.form.description || this.form.description.trim().length < 10;
      default:
        return false;
    }
  }

  // Get error message for field
  getFieldErrorMessage(fieldName: string): string {
    switch (fieldName) {
      case 'type':
        return 'Please select an incident type';
      case 'severity':
        return 'Please select a personal impact level';
      case 'description':
        if (!this.form.description || this.form.description.trim().length === 0) {
          return 'Please provide a brief description of the incident';
        }
        if (this.form.description.trim().length < 10) {
          return 'Description must be at least 10 characters';
        }
        return '';
      default:
        return '';
    }
  }

  // Check if field is valid
  isFieldValid(fieldName: string): boolean {
    if (!this.fieldsTouched[fieldName]) {
      return false;
    }

    switch (fieldName) {
      case 'type':
        return !!this.form.type;
      case 'severity':
        return !!this.form.severity;
      case 'description':
        return this.form.description.trim().length >= 10;
      default:
        return false;
    }
  }

  // Get validation errors for form banner
  getFormErrors(): string[] {
    const errors: string[] = [];

    if (!this.form.type) {
      errors.push('Incident type is required');
    }
    if (!this.form.severity) {
      errors.push('Personal impact level is required');
    }
    if (!this.form.description || this.form.description.trim().length < 10) {
      errors.push('A brief description (at least 10 characters) is required');
    }

    return errors;
  }

  // Show form error banner
  get showFormErrorBanner(): boolean {
    return this.formSubmitAttempted && !this.isFormValid;
  }

  get isFormValid(): boolean {
    return !!(
      this.form.type &&
      this.form.severity &&
      this.form.description.trim() &&
      this.form.description.trim().length >= 10
    );
  }

  get pendingFollowUps(): number {
    return this.incidentHistory.filter((i) => i.status === 'follow_up_scheduled').length;
  }

  onSegmentChange(event: CustomEvent): void {
    this.selectedSegment = event.detail.value;
  }

  onDateChange(event: CustomEvent): void {
    this.form.date = event.detail.value;
    this.isDatePickerOpen = false;
  }

  onTimeChange(event: CustomEvent): void {
    this.form.time = event.detail.value;
    this.isTimePickerOpen = false;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  formatTime(timeString: string): string {
    const date = new Date(timeString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  }

  formatHistoryDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }

  getTypeLabel(type: IncidentType): string {
    const found = this.incidentTypes.find((t) => t.value === type);
    return found ? found.label : type;
  }

  getSeverityColor(severity: SeverityLevel): string {
    switch (severity) {
      case 'low':
        return 'success';
      case 'moderate':
        return 'warning';
      case 'high':
        return 'orange';
      case 'critical':
        return 'danger';
      default:
        return 'medium';
    }
  }

  getStatusColor(status: Incident['status']): string {
    switch (status) {
      case 'logged':
        return 'medium';
      case 'reviewed':
        return 'success';
      case 'follow_up_scheduled':
        return 'primary';
      default:
        return 'medium';
    }
  }

  getStatusLabel(status: Incident['status']): string {
    switch (status) {
      case 'logged':
        return 'Logged';
      case 'reviewed':
        return 'Reviewed';
      case 'follow_up_scheduled':
        return 'Follow-up Scheduled';
      default:
        return status;
    }
  }

  onSubmit(): void {
    this.formSubmitAttempted = true;

    // Mark all required fields as touched
    this.fieldsTouched['type'] = true;
    this.fieldsTouched['severity'] = true;
    this.fieldsTouched['description'] = true;

    if (!this.isFormValid) {
      // Scroll to error banner or first error field
      return;
    }

    const newIncident: Incident = {
      id: Date.now().toString(),
      date: this.form.date.split('T')[0],
      time: new Date(this.form.time).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
      type: this.form.type!,
      severity: this.form.severity!,
      description: this.form.description,
      currentFeeling: this.form.currentFeeling,
      requestFollowUp: this.form.requestFollowUp,
      status: this.form.requestFollowUp ? 'follow_up_scheduled' : 'logged',
      createdAt: new Date().toISOString(),
    };

    this.incidentHistory.unshift(newIncident);
    this.resetForm();
    this.selectedSegment = 'history';

    console.log('Incident logged:', newIncident);
  }

  resetForm(): void {
    this.form = {
      date: new Date().toISOString(),
      time: new Date().toISOString(),
      type: null,
      severity: null,
      description: '',
      currentFeeling: '',
      requestFollowUp: false,
    };

    // Reset validation state
    this.formSubmitAttempted = false;
    this.fieldsTouched = {
      type: false,
      severity: false,
      description: false,
    };
  }

  onViewIncident(incident: Incident): void {
    console.log('Viewing incident:', incident.id);
  }
}

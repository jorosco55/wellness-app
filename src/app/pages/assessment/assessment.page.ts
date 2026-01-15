import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonChip,
  IonSegment,
  IonSegmentButton,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  clipboardOutline,
  checkmarkCircleOutline,
  timeOutline,
  alertCircleOutline,
  chevronForwardOutline,
  calendarOutline,
  trendingUpOutline,
  documentTextOutline,
} from 'ionicons/icons';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

interface Assessment {
  id: string;
  title: string;
  description: string;
  duration: string;
  status: 'available' | 'in_progress' | 'completed' | 'overdue';
  dueDate?: string;
  lastCompleted?: string;
  frequency: string;
  category: 'wellness' | 'training' | 'compliance';
}

interface AssessmentHistory {
  id: string;
  assessmentId: string;
  title: string;
  completedDate: string;
  score?: number;
  maxScore?: number;
  status: 'passed' | 'needs_attention' | 'failed';
}

@Component({
  selector: 'app-assessment',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
    IonChip,
    IonSegment,
    IonSegmentButton,
    SkeletonComponent,
  ],
  templateUrl: './assessment.page.html',
  styleUrl: './assessment.page.scss',
})
export class AssessmentPage implements OnInit {
  isLoading = true;
  selectedSegment: 'available' | 'history' = 'available';

  assessments: Assessment[] = [
    {
      id: 'pac-annual',
      title: 'Annual PAC Assessment',
      description: 'Comprehensive psychological wellness evaluation',
      duration: '30-45 min',
      status: 'available',
      dueDate: 'Jan 20, 2026',
      frequency: 'Annual',
      category: 'wellness',
    },
    {
      id: 'weekly-checkin',
      title: 'Weekly Wellness Check-in',
      description: 'Quick self-assessment of current mental state',
      duration: '5 min',
      status: 'overdue',
      dueDate: 'Jan 12, 2026',
      frequency: 'Weekly',
      category: 'wellness',
    },
    {
      id: 'stress-assessment',
      title: 'Stress Impact Assessment',
      description: 'Evaluate stress levels and coping mechanisms',
      duration: '15 min',
      status: 'available',
      frequency: 'Monthly',
      category: 'wellness',
    },
    {
      id: 'peer-support-cert',
      title: 'Peer Support Certification',
      description: 'Annual certification renewal assessment',
      duration: '20 min',
      status: 'completed',
      lastCompleted: 'Dec 15, 2025',
      frequency: 'Annual',
      category: 'training',
    },
    {
      id: 'critical-incident',
      title: 'Critical Incident Debrief',
      description: 'Post-incident wellness assessment',
      duration: '10 min',
      status: 'in_progress',
      frequency: 'As needed',
      category: 'compliance',
    },
  ];

  assessmentHistory: AssessmentHistory[] = [
    {
      id: 'hist-1',
      assessmentId: 'weekly-checkin',
      title: 'Weekly Wellness Check-in',
      completedDate: 'Jan 5, 2026',
      score: 82,
      maxScore: 100,
      status: 'passed',
    },
    {
      id: 'hist-2',
      assessmentId: 'peer-support-cert',
      title: 'Peer Support Certification',
      completedDate: 'Dec 15, 2025',
      score: 95,
      maxScore: 100,
      status: 'passed',
    },
    {
      id: 'hist-3',
      assessmentId: 'stress-assessment',
      title: 'Stress Impact Assessment',
      completedDate: 'Dec 1, 2025',
      score: 68,
      maxScore: 100,
      status: 'needs_attention',
    },
    {
      id: 'hist-4',
      assessmentId: 'weekly-checkin',
      title: 'Weekly Wellness Check-in',
      completedDate: 'Nov 28, 2025',
      score: 75,
      maxScore: 100,
      status: 'passed',
    },
    {
      id: 'hist-5',
      assessmentId: 'pac-annual',
      title: 'Annual PAC Assessment',
      completedDate: 'Jan 15, 2025',
      score: 88,
      maxScore: 100,
      status: 'passed',
    },
  ];

  constructor(private router: Router) {
    addIcons({
      clipboardOutline,
      checkmarkCircleOutline,
      timeOutline,
      alertCircleOutline,
      chevronForwardOutline,
      calendarOutline,
      trendingUpOutline,
      documentTextOutline,
    });
  }

  ngOnInit(): void {
    this.loadAssessments();
  }

  private loadAssessments(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 1200);
  }

  get availableAssessments(): Assessment[] {
    return this.assessments.filter((a) => a.status !== 'completed');
  }

  get overdueCount(): number {
    return this.assessments.filter((a) => a.status === 'overdue').length;
  }

  onSegmentChange(event: CustomEvent): void {
    this.selectedSegment = event.detail.value;
  }

  getStatusColor(status: Assessment['status']): string {
    switch (status) {
      case 'available':
        return 'primary';
      case 'in_progress':
        return 'warning';
      case 'completed':
        return 'success';
      case 'overdue':
        return 'danger';
      default:
        return 'medium';
    }
  }

  getStatusLabel(status: Assessment['status']): string {
    switch (status) {
      case 'available':
        return 'Available';
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'overdue':
        return 'Overdue';
      default:
        return status;
    }
  }

  getStatusIcon(status: Assessment['status']): string {
    switch (status) {
      case 'available':
        return 'clipboard-outline';
      case 'in_progress':
        return 'time-outline';
      case 'completed':
        return 'checkmark-circle-outline';
      case 'overdue':
        return 'alert-circle-outline';
      default:
        return 'clipboard-outline';
    }
  }

  getHistoryStatusColor(status: AssessmentHistory['status']): string {
    switch (status) {
      case 'passed':
        return 'success';
      case 'needs_attention':
        return 'warning';
      case 'failed':
        return 'danger';
      default:
        return 'medium';
    }
  }

  getCategoryColor(category: Assessment['category']): string {
    switch (category) {
      case 'wellness':
        return 'tertiary';
      case 'training':
        return 'secondary';
      case 'compliance':
        return 'primary';
      default:
        return 'medium';
    }
  }

  getActionLabel(status: Assessment['status']): string {
    switch (status) {
      case 'available':
        return 'Start';
      case 'in_progress':
        return 'Continue';
      case 'completed':
        return 'Retake';
      case 'overdue':
        return 'Start Now';
      default:
        return 'Open';
    }
  }

  onAssessmentAction(assessment: Assessment): void {
    this.router.navigate(['/assessment', assessment.id]);
  }

  onStartAssessment(assessment: Assessment): void {
    this.router.navigate(['/assessment', assessment.id]);
  }

  onContinueAssessment(assessment: Assessment): void {
    this.router.navigate(['/assessment', assessment.id]);
  }

  onViewResult(history: AssessmentHistory): void {
    console.log('Viewing result:', history.id);
  }
}

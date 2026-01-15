import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonToggle,
  IonButtons,
  IonAvatar,
  IonChip,
  IonAccordionGroup,
  IonAccordion,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline,
  mailOutline,
  callOutline,
  shieldCheckmarkOutline,
  notificationsOutline,
  lockClosedOutline,
  helpCircleOutline,
  documentTextOutline,
  logOutOutline,
  chevronForwardOutline,
  moonOutline,
  fingerPrintOutline,
  cloudDownloadOutline,
  trashOutline,
  starOutline,
  ribbonOutline,
  calendarOutline,
  trendingUpOutline,
  heartOutline,
  settingsOutline,
  chevronDownOutline,
} from 'ionicons/icons';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  badgeNumber: string;
  yearsOfService: number;
  joinDate: string;
  avatar?: string;
}

interface WellnessStats {
  currentScore: number;
  assessmentsCompleted: number;
  incidentsLogged: number;
  checkInStreak: number;
  lastCheckIn: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedDate: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
    IonToggle,
    IonButtons,
    IonAvatar,
    IonChip,
    IonAccordionGroup,
    IonAccordion,
    SkeletonComponent,
  ],
  templateUrl: './profile.page.html',
  styleUrl: './profile.page.scss',
})
export class ProfilePage implements OnInit {
  isLoading = true;

  user: UserProfile = {
    id: '1',
    firstName: 'Jason',
    lastName: 'Orosco',
    email: 'j.orosco@department.gov',
    phone: '(555) 123-4567',
    department: 'Metro Fire Department',
    role: 'Firefighter/Paramedic',
    badgeNumber: '4521',
    yearsOfService: 8,
    joinDate: '2018-03-15',
  };

  stats: WellnessStats = {
    currentScore: 78,
    assessmentsCompleted: 24,
    incidentsLogged: 12,
    checkInStreak: 5,
    lastCheckIn: '2026-01-12',
  };

  achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Check-in',
      description: 'Completed your first wellness check-in',
      icon: 'heart-outline',
      earnedDate: '2025-01-20',
    },
    {
      id: '2',
      title: 'Week Warrior',
      description: 'Maintained a 7-day check-in streak',
      icon: 'ribbon-outline',
      earnedDate: '2025-06-15',
    },
    {
      id: '3',
      title: 'Peer Champion',
      description: 'Completed peer support training',
      icon: 'star-outline',
      earnedDate: '2025-09-01',
    },
  ];

  // Settings
  settings = {
    pushNotifications: true,
    emailNotifications: true,
    reminderNotifications: true,
    darkMode: false,
    biometricLock: false,
  };

  constructor(private router: Router) {
    addIcons({
      personOutline,
      mailOutline,
      callOutline,
      shieldCheckmarkOutline,
      notificationsOutline,
      lockClosedOutline,
      helpCircleOutline,
      documentTextOutline,
      logOutOutline,
      chevronForwardOutline,
      moonOutline,
      fingerPrintOutline,
      cloudDownloadOutline,
      trashOutline,
      starOutline,
      ribbonOutline,
      calendarOutline,
      trendingUpOutline,
      heartOutline,
      settingsOutline,
      chevronDownOutline,
    });
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  private loadProfile(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 1000);
  }

  get userInitials(): string {
    return `${this.user.firstName.charAt(0)}${this.user.lastName.charAt(0)}`;
  }

  get fullName(): string {
    return `${this.user.firstName} ${this.user.lastName}`;
  }

  getScoreColor(): string {
    if (this.stats.currentScore >= 80) return 'success';
    if (this.stats.currentScore >= 60) return 'warning';
    return 'danger';
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  onEditProfile(): void {
    console.log('Edit profile');
  }

  onViewWellnessHistory(): void {
    console.log('View wellness history');
  }

  onChangePassword(): void {
    console.log('Change password');
  }

  onPrivacySettings(): void {
    console.log('Privacy settings');
  }

  onHelpSupport(): void {
    console.log('Help & support');
  }

  onTermsOfService(): void {
    console.log('Terms of service');
  }

  onExportData(): void {
    console.log('Export data');
  }

  onDeleteAccount(): void {
    console.log('Delete account');
  }

  onLogout(): void {
    console.log('Logout');
    this.router.navigate(['/tabs/dashboard']);
  }

  onSettingChange(setting: string, event: CustomEvent): void {
    (this.settings as any)[setting] = event.detail.checked;
    console.log('Setting changed:', setting, event.detail.checked);
  }
}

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
  IonCardContent,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonList,
  IonItem,
  IonLabel,
  IonChip,
  IonProgressBar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personCircleOutline,
  alertCircleOutline,
  checkmarkCircleOutline,
  chatbubbleOutline,
  documentTextOutline,
  peopleOutline,
  heartOutline,
  calendarOutline,
  warningOutline,
  notificationsOutline,
} from 'ionicons/icons';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

interface Alert {
  id: number;
  message: string;
  type: 'warning' | 'info' | 'success';
  icon: string;
}

interface UpcomingItem {
  id: number;
  title: string;
  date: string;
  type: string;
}

@Component({
  selector: 'app-dashboard',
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
    IonCardContent,
    IonButton,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonList,
    IonItem,
    IonLabel,
    IonChip,
    IonProgressBar,
    SkeletonComponent,
  ],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
})
export class DashboardPage implements OnInit {
  isLoading = true;
  userName = 'Jason';
  wellnessScore = 78;
  wellnessMaxScore = 100;

  alerts: Alert[] = [
    {
      id: 1,
      message: 'Weekly check-in due today',
      type: 'warning',
      icon: 'alert-circle-outline',
    },
    {
      id: 2,
      message: 'Training certification expiring soon',
      type: 'info',
      icon: 'notifications-outline',
    },
  ];

  upcomingItems: UpcomingItem[] = [
    {
      id: 1,
      title: 'Annual PAC Assessment',
      date: 'Jan 20, 2026',
      type: 'assessment',
    },
    {
      id: 2,
      title: 'Stress First Aid Training',
      date: 'Feb 5, 2026',
      type: 'training',
    },
    {
      id: 3,
      title: 'Peer Support Meeting',
      date: 'Jan 25, 2026',
      type: 'meeting',
    },
  ];

  constructor(private router: Router) {
    addIcons({
      personCircleOutline,
      alertCircleOutline,
      checkmarkCircleOutline,
      chatbubbleOutline,
      documentTextOutline,
      peopleOutline,
      heartOutline,
      calendarOutline,
      warningOutline,
      notificationsOutline,
    });
  }

  ngOnInit(): void {
    // Simulate loading data from API
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.isLoading = true;
    // Simulate API call delay
    setTimeout(() => {
      this.isLoading = false;
    }, 1500);
  }

  getScoreColor(): string {
    if (this.wellnessScore >= 80) return 'success';
    if (this.wellnessScore >= 60) return 'warning';
    return 'danger';
  }

  getScoreProgress(): number {
    return this.wellnessScore / this.wellnessMaxScore;
  }

  getAlertColor(type: string): string {
    switch (type) {
      case 'warning':
        return 'warning';
      case 'info':
        return 'primary';
      case 'success':
        return 'success';
      default:
        return 'medium';
    }
  }

  onQuickAction(action: string): void {
    switch (action) {
      case 'check-in':
        this.router.navigate(['/tabs/assessment']);
        break;
      case 'resources':
        this.router.navigate(['/tabs/resources']);
        break;
      case 'incident':
        this.router.navigate(['/tabs/incident-log']);
        break;
      case 'peer-support':
        this.router.navigate(['/tabs/resources']);
        break;
      default:
        console.log('Quick action:', action);
    }
  }

  onViewProfile(): void {
    this.router.navigate(['/tabs/profile']);
  }

  onDismissAlert(alertId: number): void {
    this.alerts = this.alerts.filter((a) => a.id !== alertId);
  }

  onUpcomingItemClick(item: UpcomingItem): void {
    if (item.type === 'assessment') {
      this.router.navigate(['/tabs/assessment']);
    } else {
      console.log('Upcoming item clicked:', item);
    }
  }
}

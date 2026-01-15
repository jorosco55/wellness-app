import { Component, OnInit } from '@angular/core';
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
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonChip,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonAccordionGroup,
  IonAccordion,
  IonFab,
  IonFabButton,
  IonFabList,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  callOutline,
  chatbubbleOutline,
  documentTextOutline,
  heartOutline,
  peopleOutline,
  shieldCheckmarkOutline,
  linkOutline,
  bookOutline,
  videocamOutline,
  warningOutline,
  medkitOutline,
  helpCircleOutline,
  chevronForwardOutline,
  starOutline,
  listOutline,
} from 'ionicons/icons';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

interface CrisisResource {
  id: string;
  name: string;
  phone?: string;
  text?: string;
  description: string;
  available: string;
  icon: string;
}

interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'articles' | 'videos' | 'tools' | 'programs';
  icon: string;
  isFeatured?: boolean;
  url?: string;
}

interface SupportProgram {
  id: string;
  name: string;
  description: string;
  contact: string;
  icon: string;
}

@Component({
  selector: 'app-resources',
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
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
    IonChip,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonAccordionGroup,
    IonAccordion,
    IonFab,
    IonFabButton,
    IonFabList,
    SkeletonComponent,
  ],
  templateUrl: './resources.page.html',
  styleUrl: './resources.page.scss',
})
export class ResourcesPage implements OnInit {
  isLoading = true;
  searchQuery: string = '';
  selectedCategory: string = 'all';

  crisisResources: CrisisResource[] = [
    {
      id: 'crisis-line',
      name: '988 Suicide & Crisis Lifeline',
      phone: '988',
      text: '988',
      description: '24/7 support for anyone in emotional distress',
      available: '24/7',
      icon: 'call-outline',
    },
    {
      id: 'safe-call-now',
      name: 'Safe Call Now',
      phone: '1-206-459-3020',
      description: 'Crisis line specifically for first responders',
      available: '24/7',
      icon: 'shield-checkmark-outline',
    },
    {
      id: 'copline',
      name: 'COPLINE',
      phone: '1-800-267-5463',
      description: 'Confidential support for law enforcement',
      available: '24/7',
      icon: 'people-outline',
    },
    {
      id: 'fire-hero',
      name: 'Fire/EMS Helpline',
      phone: '1-888-731-4376',
      description: 'Support for firefighters and EMS personnel',
      available: '24/7',
      icon: 'medkit-outline',
    },
  ];

  supportPrograms: SupportProgram[] = [
    {
      id: 'peer-support',
      name: 'Peer Support Program',
      description: 'Connect with trained peer supporters from your department',
      contact: 'Contact your supervisor or wellness coordinator',
      icon: 'people-outline',
    },
    {
      id: 'eap',
      name: 'Employee Assistance Program (EAP)',
      description: 'Free confidential counseling and support services',
      contact: '1-800-555-0123',
      icon: 'heart-outline',
    },
    {
      id: 'chaplain',
      name: 'Chaplain Services',
      description: 'Spiritual and emotional support available to all',
      contact: 'chaplain@department.gov',
      icon: 'help-circle-outline',
    },
  ];

  resources: Resource[] = [
    {
      id: 'stress-management',
      title: 'Stress Management for First Responders',
      description: 'Evidence-based techniques for managing occupational stress',
      category: 'articles',
      icon: 'document-text-outline',
      isFeatured: true,
    },
    {
      id: 'sleep-hygiene',
      title: 'Sleep Hygiene Guide',
      description: 'Improve sleep quality for shift workers',
      category: 'articles',
      icon: 'document-text-outline',
    },
    {
      id: 'ptsd-awareness',
      title: 'Understanding PTSD',
      description: 'Recognize signs and symptoms of post-traumatic stress',
      category: 'articles',
      icon: 'document-text-outline',
    },
    {
      id: 'breathing-video',
      title: 'Tactical Breathing Techniques',
      description: '5-minute guided breathing exercise for stress relief',
      category: 'videos',
      icon: 'videocam-outline',
      isFeatured: true,
    },
    {
      id: 'mindfulness-video',
      title: 'Mindfulness for First Responders',
      description: 'Introduction to mindfulness practices',
      category: 'videos',
      icon: 'videocam-outline',
    },
    {
      id: 'decompression-video',
      title: 'Post-Shift Decompression',
      description: 'Techniques to transition from work to home',
      category: 'videos',
      icon: 'videocam-outline',
    },
    {
      id: 'mood-tracker',
      title: 'Daily Mood Tracker',
      description: 'Track your emotional well-being over time',
      category: 'tools',
      icon: 'heart-outline',
    },
    {
      id: 'journal',
      title: 'Wellness Journal',
      description: 'Private journaling for processing experiences',
      category: 'tools',
      icon: 'book-outline',
    },
    {
      id: 'resilience',
      title: 'Resilience Training Program',
      description: '8-week program to build mental resilience',
      category: 'programs',
      icon: 'shield-checkmark-outline',
      isFeatured: true,
    },
    {
      id: 'family-support',
      title: 'Family Support Resources',
      description: 'Resources for families of first responders',
      category: 'programs',
      icon: 'people-outline',
    },
  ];

  constructor() {
    addIcons({
      callOutline,
      chatbubbleOutline,
      documentTextOutline,
      heartOutline,
      peopleOutline,
      shieldCheckmarkOutline,
      linkOutline,
      bookOutline,
      videocamOutline,
      warningOutline,
      medkitOutline,
      helpCircleOutline,
      chevronForwardOutline,
      starOutline,
      listOutline,
    });
  }

  ngOnInit(): void {
    this.loadResources();
  }

  private loadResources(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 1000);
  }

  get filteredResources(): Resource[] {
    let filtered = this.resources;

    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter((r) => r.category === this.selectedCategory);
    }

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }

  get featuredResources(): Resource[] {
    return this.resources.filter((r) => r.isFeatured);
  }

  onSearchChange(event: CustomEvent): void {
    this.searchQuery = event.detail.value || '';
  }

  onCategoryChange(event: CustomEvent): void {
    this.selectedCategory = event.detail.value;
  }

  onCallCrisisLine(resource: CrisisResource): void {
    if (resource.phone) {
      window.location.href = `tel:${resource.phone.replace(/-/g, '')}`;
    }
  }

  onTextCrisisLine(resource: CrisisResource): void {
    if (resource.text) {
      window.location.href = `sms:${resource.text}`;
    }
  }

  onOpenResource(resource: Resource): void {
    console.log('Opening resource:', resource.id);
    // Navigation to resource detail or external URL
  }

  onContactProgram(program: SupportProgram): void {
    console.log('Contacting program:', program.id);
  }

  getCategoryLabel(category: string): string {
    switch (category) {
      case 'articles':
        return 'Article';
      case 'videos':
        return 'Video';
      case 'tools':
        return 'Tool';
      case 'programs':
        return 'Program';
      default:
        return category;
    }
  }

  getCategoryColor(category: string): string {
    switch (category) {
      case 'articles':
        return 'primary';
      case 'videos':
        return 'secondary';
      case 'tools':
        return 'tertiary';
      case 'programs':
        return 'success';
      default:
        return 'medium';
    }
  }

  onCrisisFabCall(): void {
    // Default to 988 Suicide & Crisis Lifeline
    window.location.href = 'tel:988';
  }

  scrollToCrisisSection(): void {
    const crisisCard = document.querySelector('.crisis-card');
    if (crisisCard) {
      crisisCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

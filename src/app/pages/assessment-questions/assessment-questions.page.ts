import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonButtons,
  IonBackButton,
  IonProgressBar,
  IonCard,
  IonCardContent,
  IonRadioGroup,
  IonRadio,
  IonItem,
  IonLabel,
  IonRange,
  IonTextarea,
  IonCheckbox,
  IonFooter,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  arrowForwardOutline,
  checkmarkCircleOutline,
  closeOutline,
} from 'ionicons/icons';

type QuestionType = 'scale' | 'multiple_choice' | 'yes_no' | 'text' | 'checkbox';

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  scaleMin?: number;
  scaleMax?: number;
  scaleMinLabel?: string;
  scaleMaxLabel?: string;
  required: boolean;
}

interface AssessmentConfig {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

@Component({
  selector: 'app-assessment-questions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonButtons,
    IonBackButton,
    IonProgressBar,
    IonCard,
    IonCardContent,
    IonRadioGroup,
    IonRadio,
    IonItem,
    IonLabel,
    IonRange,
    IonTextarea,
    IonCheckbox,
    IonFooter,
  ],
  templateUrl: './assessment-questions.page.html',
  styleUrl: './assessment-questions.page.scss',
})
export class AssessmentQuestionsPage implements OnInit {
  assessmentId: string = '';
  currentQuestionIndex: number = 0;
  answers: Map<string, any> = new Map();
  isCompleted: boolean = false;

  // Sample assessment configurations
  assessments: Map<string, AssessmentConfig> = new Map([
    [
      'weekly-checkin',
      {
        id: 'weekly-checkin',
        title: 'Weekly Wellness Check-in',
        description: 'Quick self-assessment of current mental state',
        questions: [
          {
            id: 'q1',
            text: 'How would you rate your overall mood this week?',
            type: 'scale',
            scaleMin: 1,
            scaleMax: 10,
            scaleMinLabel: 'Very Low',
            scaleMaxLabel: 'Excellent',
            required: true,
          },
          {
            id: 'q2',
            text: 'How well did you sleep this past week?',
            type: 'multiple_choice',
            options: [
              'Very poorly - frequent disruptions',
              'Poorly - some trouble sleeping',
              'Fair - occasional issues',
              'Well - mostly restful',
              'Very well - consistently good sleep',
            ],
            required: true,
          },
          {
            id: 'q3',
            text: 'Have you experienced any of the following this week?',
            type: 'checkbox',
            options: [
              'Anxiety or excessive worry',
              'Difficulty concentrating',
              'Irritability or anger',
              'Fatigue or low energy',
              'Loss of interest in activities',
              'None of the above',
            ],
            required: true,
          },
          {
            id: 'q4',
            text: 'Have you been able to engage in self-care activities?',
            type: 'yes_no',
            required: true,
          },
          {
            id: 'q5',
            text: 'Is there anything specific you would like to share about your week?',
            type: 'text',
            required: false,
          },
        ],
      },
    ],
    [
      'pac-annual',
      {
        id: 'pac-annual',
        title: 'Annual PAC Assessment',
        description: 'Comprehensive psychological wellness evaluation',
        questions: [
          {
            id: 'q1',
            text: 'Over the past month, how often have you felt nervous or on edge?',
            type: 'multiple_choice',
            options: [
              'Not at all',
              'Several days',
              'More than half the days',
              'Nearly every day',
            ],
            required: true,
          },
          {
            id: 'q2',
            text: 'How would you rate your ability to manage work-related stress?',
            type: 'scale',
            scaleMin: 1,
            scaleMax: 10,
            scaleMinLabel: 'Very Difficult',
            scaleMaxLabel: 'Very Easy',
            required: true,
          },
          {
            id: 'q3',
            text: 'Have you experienced any traumatic incidents in the past year that still affect you?',
            type: 'yes_no',
            required: true,
          },
          {
            id: 'q4',
            text: 'How connected do you feel to your support network (family, friends, colleagues)?',
            type: 'scale',
            scaleMin: 1,
            scaleMax: 10,
            scaleMinLabel: 'Very Disconnected',
            scaleMaxLabel: 'Very Connected',
            required: true,
          },
          {
            id: 'q5',
            text: 'Which coping strategies do you currently use?',
            type: 'checkbox',
            options: [
              'Exercise or physical activity',
              'Talking to friends/family',
              'Professional counseling',
              'Meditation or mindfulness',
              'Hobbies or recreational activities',
              'Peer support programs',
            ],
            required: true,
          },
          {
            id: 'q6',
            text: 'Is there anything else you would like your wellness coordinator to know?',
            type: 'text',
            required: false,
          },
        ],
      },
    ],
    [
      'stress-assessment',
      {
        id: 'stress-assessment',
        title: 'Stress Impact Assessment',
        description: 'Evaluate stress levels and coping mechanisms',
        questions: [
          {
            id: 'q1',
            text: 'How would you rate your current stress level?',
            type: 'scale',
            scaleMin: 1,
            scaleMax: 10,
            scaleMinLabel: 'No Stress',
            scaleMaxLabel: 'Extreme Stress',
            required: true,
          },
          {
            id: 'q2',
            text: 'What are the primary sources of your stress?',
            type: 'checkbox',
            options: [
              'Work demands',
              'Critical incidents',
              'Family/relationships',
              'Financial concerns',
              'Health issues',
              'Sleep problems',
            ],
            required: true,
          },
          {
            id: 'q3',
            text: 'How is stress affecting your job performance?',
            type: 'multiple_choice',
            options: [
              'Not affecting it',
              'Slightly affecting it',
              'Moderately affecting it',
              'Significantly affecting it',
              'Severely affecting it',
            ],
            required: true,
          },
          {
            id: 'q4',
            text: 'Would you like to speak with a peer support specialist?',
            type: 'yes_no',
            required: true,
          },
        ],
      },
    ],
  ]);

  currentAssessment: AssessmentConfig | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    addIcons({
      arrowBackOutline,
      arrowForwardOutline,
      checkmarkCircleOutline,
      closeOutline,
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.assessmentId = params.get('id') || 'weekly-checkin';
      this.currentAssessment = this.assessments.get(this.assessmentId) || null;

      if (!this.currentAssessment) {
        // Default to weekly check-in if assessment not found
        this.currentAssessment = this.assessments.get('weekly-checkin')!;
      }
    });
  }

  get currentQuestion(): Question | null {
    if (!this.currentAssessment) return null;
    return this.currentAssessment.questions[this.currentQuestionIndex];
  }

  get progress(): number {
    if (!this.currentAssessment) return 0;
    return (this.currentQuestionIndex + 1) / this.currentAssessment.questions.length;
  }

  get progressText(): string {
    if (!this.currentAssessment) return '';
    return `Question ${this.currentQuestionIndex + 1} of ${this.currentAssessment.questions.length}`;
  }

  get canGoBack(): boolean {
    return this.currentQuestionIndex > 0;
  }

  get canGoForward(): boolean {
    if (!this.currentQuestion) return false;
    if (!this.currentQuestion.required) return true;
    return this.answers.has(this.currentQuestion.id);
  }

  get isLastQuestion(): boolean {
    if (!this.currentAssessment) return false;
    return this.currentQuestionIndex === this.currentAssessment.questions.length - 1;
  }

  getCurrentAnswer(): any {
    if (!this.currentQuestion) return null;
    return this.answers.get(this.currentQuestion.id);
  }

  onScaleChange(event: CustomEvent): void {
    if (!this.currentQuestion) return;
    this.answers.set(this.currentQuestion.id, event.detail.value);
  }

  onRadioChange(event: CustomEvent): void {
    if (!this.currentQuestion) return;
    this.answers.set(this.currentQuestion.id, event.detail.value);
  }

  onTextChange(event: CustomEvent): void {
    if (!this.currentQuestion) return;
    this.answers.set(this.currentQuestion.id, event.detail.value);
  }

  onCheckboxChange(option: string, event: CustomEvent): void {
    if (!this.currentQuestion) return;
    const currentAnswers: string[] = this.answers.get(this.currentQuestion.id) || [];

    if (event.detail.checked) {
      if (!currentAnswers.includes(option)) {
        currentAnswers.push(option);
      }
    } else {
      const index = currentAnswers.indexOf(option);
      if (index > -1) {
        currentAnswers.splice(index, 1);
      }
    }

    this.answers.set(this.currentQuestion.id, [...currentAnswers]);
  }

  isCheckboxChecked(option: string): boolean {
    if (!this.currentQuestion) return false;
    const currentAnswers: string[] = this.answers.get(this.currentQuestion.id) || [];
    return currentAnswers.includes(option);
  }

  onPrevious(): void {
    if (this.canGoBack) {
      this.currentQuestionIndex--;
    }
  }

  onNext(): void {
    if (this.isLastQuestion) {
      this.submitAssessment();
    } else if (this.canGoForward) {
      this.currentQuestionIndex++;
    }
  }

  submitAssessment(): void {
    console.log('Assessment submitted:', {
      assessmentId: this.assessmentId,
      answers: Object.fromEntries(this.answers),
    });
    this.isCompleted = true;
  }

  onClose(): void {
    this.router.navigate(['/tabs/assessment']);
  }

  onViewResults(): void {
    // Navigate to results or back to assessment list
    this.router.navigate(['/tabs/assessment']);
  }

  onReturnToDashboard(): void {
    this.router.navigate(['/tabs/dashboard']);
  }
}

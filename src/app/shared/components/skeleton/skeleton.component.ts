import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonSkeletonText,
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonGrid,
  IonRow,
  IonCol,
} from '@ionic/angular/standalone';

/**
 * Skeleton Loading Components
 *
 * Provides visual placeholders during async data loading.
 * Prevents layout shifts and gives users immediate feedback.
 *
 * Usage:
 * - <app-skeleton type="dashboard"></app-skeleton>
 * - <app-skeleton type="card"></app-skeleton>
 * - <app-skeleton type="list" [count]="5"></app-skeleton>
 * - <app-skeleton type="profile"></app-skeleton>
 * - <app-skeleton type="assessment"></app-skeleton>
 * - <app-skeleton type="resource"></app-skeleton>
 */
@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [
    CommonModule,
    IonSkeletonText,
    IonCard,
    IonCardHeader,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonGrid,
    IonRow,
    IonCol,
  ],
  template: `
    <!-- Dashboard Skeleton -->
    @if (type === 'dashboard') {
      <div class="skeleton-dashboard">
        <!-- Welcome Section -->
        <div class="skeleton-welcome">
          <ion-skeleton-text [animated]="true" class="skeleton-title"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-subtitle"></ion-skeleton-text>
        </div>

        <!-- Score and Alerts Row -->
        <ion-grid class="ion-no-padding">
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card class="skeleton-card">
                <ion-card-header>
                  <ion-skeleton-text [animated]="true" class="skeleton-card-title"></ion-skeleton-text>
                </ion-card-header>
                <ion-card-content>
                  <div class="skeleton-score-display">
                    <ion-skeleton-text [animated]="true" class="skeleton-score"></ion-skeleton-text>
                  </div>
                  <ion-skeleton-text [animated]="true" class="skeleton-progress"></ion-skeleton-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card class="skeleton-card">
                <ion-card-header>
                  <ion-skeleton-text [animated]="true" class="skeleton-card-title"></ion-skeleton-text>
                </ion-card-header>
                <ion-card-content>
                  <div class="skeleton-alert-item">
                    <ion-skeleton-text [animated]="true" class="skeleton-icon"></ion-skeleton-text>
                    <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
                  </div>
                  <div class="skeleton-alert-item">
                    <ion-skeleton-text [animated]="true" class="skeleton-icon"></ion-skeleton-text>
                    <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <!-- Quick Actions -->
        <ion-card class="skeleton-card">
          <ion-card-header>
            <ion-skeleton-text [animated]="true" class="skeleton-card-title"></ion-skeleton-text>
          </ion-card-header>
          <ion-card-content>
            <ion-grid class="ion-no-padding">
              <ion-row>
                @for (i of [1, 2, 3, 4]; track i) {
                  <ion-col size="6" size-md="3">
                    <div class="skeleton-action-btn">
                      <ion-skeleton-text [animated]="true" class="skeleton-action-icon"></ion-skeleton-text>
                      <ion-skeleton-text [animated]="true" class="skeleton-action-text"></ion-skeleton-text>
                    </div>
                  </ion-col>
                }
              </ion-row>
            </ion-grid>
          </ion-card-content>
        </ion-card>

        <!-- Upcoming -->
        <ion-card class="skeleton-card">
          <ion-card-header>
            <ion-skeleton-text [animated]="true" class="skeleton-card-title"></ion-skeleton-text>
          </ion-card-header>
          <ion-card-content>
            @for (i of [1, 2, 3]; track i) {
              <div class="skeleton-list-item">
                <ion-skeleton-text [animated]="true" class="skeleton-icon"></ion-skeleton-text>
                <div class="skeleton-list-content">
                  <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
                  <ion-skeleton-text [animated]="true" class="skeleton-text-short"></ion-skeleton-text>
                </div>
                <ion-skeleton-text [animated]="true" class="skeleton-chip"></ion-skeleton-text>
              </div>
            }
          </ion-card-content>
        </ion-card>
      </div>
    }

    <!-- Card Skeleton -->
    @if (type === 'card') {
      <ion-card class="skeleton-card">
        <ion-card-header>
          <ion-skeleton-text [animated]="true" class="skeleton-card-title"></ion-skeleton-text>
        </ion-card-header>
        <ion-card-content>
          <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-text-short"></ion-skeleton-text>
        </ion-card-content>
      </ion-card>
    }

    <!-- List Skeleton -->
    @if (type === 'list') {
      <ion-list class="skeleton-list">
        @for (i of countArray; track i) {
          <ion-item class="skeleton-item">
            <ion-skeleton-text [animated]="true" class="skeleton-avatar" slot="start"></ion-skeleton-text>
            <ion-label>
              <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
              <ion-skeleton-text [animated]="true" class="skeleton-text-short"></ion-skeleton-text>
            </ion-label>
          </ion-item>
        }
      </ion-list>
    }

    <!-- Profile Skeleton -->
    @if (type === 'profile') {
      <div class="skeleton-profile">
        <!-- Profile Header -->
        <div class="skeleton-profile-header">
          <ion-skeleton-text [animated]="true" class="skeleton-avatar-large"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-name"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-role"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-department"></ion-skeleton-text>
        </div>

        <!-- Stats Card -->
        <ion-card class="skeleton-card">
          <ion-card-content>
            <div class="skeleton-stats-grid">
              @for (i of [1, 2, 3, 4]; track i) {
                <div class="skeleton-stat-item">
                  <ion-skeleton-text [animated]="true" class="skeleton-stat-icon"></ion-skeleton-text>
                  <ion-skeleton-text [animated]="true" class="skeleton-stat-value"></ion-skeleton-text>
                  <ion-skeleton-text [animated]="true" class="skeleton-stat-label"></ion-skeleton-text>
                </div>
              }
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Achievements -->
        <ion-skeleton-text [animated]="true" class="skeleton-section-header"></ion-skeleton-text>
        <div class="skeleton-achievements-scroll">
          @for (i of [1, 2, 3]; track i) {
            <ion-card class="skeleton-achievement-card">
              <ion-card-content>
                <ion-skeleton-text [animated]="true" class="skeleton-achievement-icon"></ion-skeleton-text>
                <ion-skeleton-text [animated]="true" class="skeleton-achievement-title"></ion-skeleton-text>
                <ion-skeleton-text [animated]="true" class="skeleton-achievement-desc"></ion-skeleton-text>
              </ion-card-content>
            </ion-card>
          }
        </div>

        <!-- Account Info -->
        <ion-skeleton-text [animated]="true" class="skeleton-section-header"></ion-skeleton-text>
        <ion-card class="skeleton-card">
          <ion-list class="skeleton-list">
            @for (i of [1, 2, 3, 4]; track i) {
              <ion-item class="skeleton-item">
                <ion-skeleton-text [animated]="true" class="skeleton-icon" slot="start"></ion-skeleton-text>
                <ion-label>
                  <ion-skeleton-text [animated]="true" class="skeleton-text-short"></ion-skeleton-text>
                  <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
                </ion-label>
              </ion-item>
            }
          </ion-list>
        </ion-card>
      </div>
    }

    <!-- Assessment Skeleton -->
    @if (type === 'assessment') {
      <div class="skeleton-assessment">
        <!-- Header -->
        <div class="skeleton-page-header">
          <ion-skeleton-text [animated]="true" class="skeleton-title"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-subtitle"></ion-skeleton-text>
        </div>

        <!-- Segment -->
        <ion-skeleton-text [animated]="true" class="skeleton-segment"></ion-skeleton-text>

        <!-- Assessment Cards -->
        @for (i of countArray; track i) {
          <ion-card class="skeleton-card skeleton-assessment-card">
            <ion-card-header>
              <div class="skeleton-card-meta">
                <ion-skeleton-text [animated]="true" class="skeleton-chip"></ion-skeleton-text>
                <ion-skeleton-text [animated]="true" class="skeleton-duration"></ion-skeleton-text>
              </div>
              <ion-skeleton-text [animated]="true" class="skeleton-card-title"></ion-skeleton-text>
              <ion-skeleton-text [animated]="true" class="skeleton-card-desc"></ion-skeleton-text>
            </ion-card-header>
            <ion-card-content>
              <div class="skeleton-assessment-footer">
                <ion-skeleton-text [animated]="true" class="skeleton-date"></ion-skeleton-text>
                <ion-skeleton-text [animated]="true" class="skeleton-action-indicator"></ion-skeleton-text>
              </div>
            </ion-card-content>
          </ion-card>
        }
      </div>
    }

    <!-- Resource Skeleton -->
    @if (type === 'resource') {
      <div class="skeleton-resource">
        <!-- Header -->
        <div class="skeleton-page-header">
          <ion-skeleton-text [animated]="true" class="skeleton-title"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-subtitle"></ion-skeleton-text>
        </div>

        <!-- Crisis Card -->
        <ion-card class="skeleton-card skeleton-crisis-card">
          <ion-card-header>
            <ion-skeleton-text [animated]="true" class="skeleton-card-title"></ion-skeleton-text>
            <ion-skeleton-text [animated]="true" class="skeleton-card-subtitle"></ion-skeleton-text>
          </ion-card-header>
          <ion-card-content>
            @for (i of [1, 2, 3]; track i) {
              <div class="skeleton-crisis-item">
                <ion-skeleton-text [animated]="true" class="skeleton-icon"></ion-skeleton-text>
                <div class="skeleton-crisis-content">
                  <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
                  <ion-skeleton-text [animated]="true" class="skeleton-text-short"></ion-skeleton-text>
                </div>
              </div>
            }
          </ion-card-content>
        </ion-card>

        <!-- Featured Section -->
        <ion-skeleton-text [animated]="true" class="skeleton-section-header"></ion-skeleton-text>
        <div class="skeleton-featured-scroll">
          @for (i of [1, 2, 3]; track i) {
            <ion-card class="skeleton-featured-card">
              <ion-card-content>
                <ion-skeleton-text [animated]="true" class="skeleton-featured-icon"></ion-skeleton-text>
                <ion-skeleton-text [animated]="true" class="skeleton-chip"></ion-skeleton-text>
                <ion-skeleton-text [animated]="true" class="skeleton-featured-title"></ion-skeleton-text>
                <ion-skeleton-text [animated]="true" class="skeleton-featured-desc"></ion-skeleton-text>
              </ion-card-content>
            </ion-card>
          }
        </div>

        <!-- Search and Segment -->
        <ion-skeleton-text [animated]="true" class="skeleton-section-header"></ion-skeleton-text>
        <ion-skeleton-text [animated]="true" class="skeleton-searchbar"></ion-skeleton-text>
        <ion-skeleton-text [animated]="true" class="skeleton-segment"></ion-skeleton-text>

        <!-- Resource List -->
        <ion-list class="skeleton-list">
          @for (i of [1, 2, 3, 4]; track i) {
            <ion-item class="skeleton-item">
              <ion-skeleton-text [animated]="true" class="skeleton-icon-wrapper" slot="start"></ion-skeleton-text>
              <ion-label>
                <ion-skeleton-text [animated]="true" class="skeleton-text"></ion-skeleton-text>
                <ion-skeleton-text [animated]="true" class="skeleton-text-short"></ion-skeleton-text>
              </ion-label>
              <ion-skeleton-text [animated]="true" class="skeleton-chip" slot="end"></ion-skeleton-text>
            </ion-item>
          }
        </ion-list>
      </div>
    }

    <!-- Incident Log Skeleton -->
    @if (type === 'incident') {
      <div class="skeleton-incident">
        <!-- Header -->
        <div class="skeleton-page-header">
          <ion-skeleton-text [animated]="true" class="skeleton-title"></ion-skeleton-text>
          <ion-skeleton-text [animated]="true" class="skeleton-subtitle"></ion-skeleton-text>
        </div>

        <!-- Segment -->
        <ion-skeleton-text [animated]="true" class="skeleton-segment"></ion-skeleton-text>

        <!-- Form Cards -->
        @for (i of [1, 2, 3, 4]; track i) {
          <ion-card class="skeleton-card">
            <ion-card-header>
              <ion-skeleton-text [animated]="true" class="skeleton-card-title"></ion-skeleton-text>
            </ion-card-header>
            <ion-card-content>
              @if (i === 1) {
                <div class="skeleton-datetime-row">
                  <ion-skeleton-text [animated]="true" class="skeleton-datetime"></ion-skeleton-text>
                  <ion-skeleton-text [animated]="true" class="skeleton-datetime"></ion-skeleton-text>
                </div>
              } @else if (i === 2) {
                <ion-skeleton-text [animated]="true" class="skeleton-select"></ion-skeleton-text>
              } @else if (i === 3) {
                <div class="skeleton-severity-options">
                  @for (j of [1, 2, 3, 4]; track j) {
                    <ion-skeleton-text [animated]="true" class="skeleton-severity-option"></ion-skeleton-text>
                  }
                </div>
              } @else {
                <ion-skeleton-text [animated]="true" class="skeleton-textarea"></ion-skeleton-text>
              }
            </ion-card-content>
          </ion-card>
        }

        <!-- Submit Button -->
        <ion-skeleton-text [animated]="true" class="skeleton-submit-btn"></ion-skeleton-text>
      </div>
    }
  `,
  styleUrls: ['./skeleton.component.scss'],
})
export class SkeletonComponent {
  @Input() type: 'dashboard' | 'card' | 'list' | 'profile' | 'assessment' | 'resource' | 'incident' = 'card';
  @Input() count: number = 3;

  get countArray(): number[] {
    return Array.from({ length: this.count }, (_, i) => i + 1);
  }
}

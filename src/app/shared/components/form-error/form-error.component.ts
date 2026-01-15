import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  alertCircleOutline,
  checkmarkCircleOutline,
  informationCircleOutline,
  warningOutline,
} from 'ionicons/icons';

/**
 * Form Error Component
 *
 * Displays error, success, or informational messages for form fields.
 * Uses the design system's soft colors and provides clear visual feedback.
 *
 * Usage:
 * <app-form-error
 *   type="error"
 *   message="Please enter a valid email address">
 * </app-form-error>
 *
 * <app-form-error
 *   type="success"
 *   message="Email address is valid">
 * </app-form-error>
 */
@Component({
  selector: 'app-form-error',
  standalone: true,
  imports: [CommonModule, IonIcon],
  template: `
    @if (message && show) {
      <div class="form-message" [class]="'form-message--' + type" role="alert" [attr.aria-live]="type === 'error' ? 'assertive' : 'polite'">
        <ion-icon [name]="iconName"></ion-icon>
        <span class="message-text">{{ message }}</span>
      </div>
    }
  `,
  styles: [`
    .form-message {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      margin-top: var(--app-space-sm, 8px);
      padding: var(--app-space-sm, 8px) var(--app-space-md, 16px);
      border-radius: var(--app-radius-sm, 6px);
      border-left: 3px solid currentColor;
      font-size: 0.85rem;
      line-height: 1.4;
      animation: fadeIn 0.2s ease-out;

      ion-icon {
        flex-shrink: 0;
        font-size: 1rem;
        margin-top: 1px;
      }

      .message-text {
        font-weight: 500;
      }

      // Error state
      &--error {
        background: rgba(201, 123, 123, 0.08);
        color: var(--ion-color-danger, #c97b7b);
      }

      // Success state
      &--success {
        background: rgba(107, 158, 125, 0.08);
        color: var(--ion-color-success, #6b9e7d);
      }

      // Warning state
      &--warning {
        background: rgba(212, 168, 75, 0.08);
        color: var(--ion-color-warning-shade, #bb9442);
      }

      // Info state
      &--info {
        background: rgba(91, 122, 167, 0.08);
        color: var(--ion-color-primary, #5b7aa7);
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-4px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `],
})
export class FormErrorComponent {
  @Input() type: 'error' | 'success' | 'warning' | 'info' = 'error';
  @Input() message: string = '';
  @Input() show: boolean = true;

  constructor() {
    addIcons({
      alertCircleOutline,
      checkmarkCircleOutline,
      informationCircleOutline,
      warningOutline,
    });
  }

  get iconName(): string {
    switch (this.type) {
      case 'error':
        return 'alert-circle-outline';
      case 'success':
        return 'checkmark-circle-outline';
      case 'warning':
        return 'warning-outline';
      case 'info':
        return 'information-circle-outline';
      default:
        return 'alert-circle-outline';
    }
  }
}

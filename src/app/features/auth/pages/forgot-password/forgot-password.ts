import { Component, DestroyRef, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { LoginBanner } from '../../components/login/login-banner/login-banner';
import { inject } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { finalize, takeUntil } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  imports: [RouterLink, LoginBanner, FormField],
  selector: 'app-forgot-password',
  styleUrl: './forgot-password.scss',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  private readonly authService = inject(AuthService);
  private toastService = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  private forgotPasswordModel = signal({
    email: '',
  });

  private isLoading = signal<boolean>(false);
  public cooldownTimerMs = signal<number | undefined>(undefined);

  public forgotPasswordForm = form(this.forgotPasswordModel, (path) => {
    required(path.email, { message: 'Email is required' });
    email(path.email, { message: 'Please enter a valid email address' });
  });

  onSubmit(event: Event): void {
    event.preventDefault();
    if (this.forgotPasswordForm().invalid()) {
      return;
    }
    this.isLoading.set(true);
    this.authService
      .forgetPassword(this.forgotPasswordModel().email)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.startCooldown();
        }),
      )
      .subscribe({
        next: () => {
          this.toastService.show('if Email is Correct, Check Your Email Inbox', 'success');
        },
        error: (errorResponse) => {
          this.toastService.show(
            `${errorResponse.erorr.title} ${errorResponse.error.description}`,
            'error',
          );
        },
      });
  }

  startCooldown() {
    this.isLoading.set(true);
    this.cooldownTimerMs.set(30000);

    let intervalId = setInterval(() => {
      if (this.cooldownTimerMs() !== 1000 && this.cooldownTimerMs()) {
        this.cooldownTimerMs.update((timeMs) => {
          return (timeMs! -= 1000);
        });
      } else {
        this.isLoading.set(false);
        this.cooldownTimerMs.set(undefined);
        clearInterval(intervalId);
      }
    }, 1000);
  }
}

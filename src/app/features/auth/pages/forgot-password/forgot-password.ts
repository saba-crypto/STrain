import { Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { LoginBanner } from '../../components/login/login-banner/login-banner';

@Component({
  imports: [RouterLink, LoginBanner, FormField],
  selector: 'app-forgot-password',
  styleUrl: './forgot-password.scss',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  private forgotPasswordModel = signal({
    email: '',
  });

  public forgotPasswordForm = form(this.forgotPasswordModel, (path) => {
    required(path.email, { message: 'Email is required' });
    email(path.email, { message: 'Please enter a valid email address' });
  });

  onSubmit(event: Event): void {
    event.preventDefault();
    if (this.forgotPasswordForm().invalid()) {
      return;
    }
  }
}

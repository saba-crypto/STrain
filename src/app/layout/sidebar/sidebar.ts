import { Component, ChangeDetectionStrategy, input, output, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  private readonly authService = inject(AuthService);

  public isOpen = input<boolean>(false);
  public closed = output<void>();

  public isAuthenticated = this.authService.isAuthenticated;

  public close(): void {
    this.closed.emit();
  }
}

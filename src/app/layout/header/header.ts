import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Sidebar],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './header.scss',
})
export class Header {
  public authService = inject(AuthService);
  public isAuthenticated = this.authService.isAuthenticated;
  public isLoading = this.authService.isLoading;
  public isSidebarOpen = signal<boolean>(false);

  public openSidebar(): void {
    this.isSidebarOpen.set(true);
  }

  public closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }
}

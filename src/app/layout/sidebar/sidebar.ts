import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  inject,
  effect,
  Renderer2,
  DOCUMENT,
  DestroyRef,
} from '@angular/core';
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
  private readonly renderer = inject(Renderer2);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  public isOpen = input<boolean>(false);
  public closed = output<void>();

  public isAuthenticated = this.authService.isAuthenticated;

  //disabled scroll outside of sidebar when sidebar is open
  constructor() {
    effect(() => {
      const open = this.isOpen();
      if (open) {
        this.renderer.setStyle(this.document.body, 'overflow', 'hidden');
      } else {
        this.renderer.removeStyle(this.document.body, 'overflow');
      }
    });

    this.destroyRef.onDestroy(() => {
      this.renderer.removeStyle(this.document.body, 'overflow');
    });
  }

  public close(): void {
    this.closed.emit();
  }
}

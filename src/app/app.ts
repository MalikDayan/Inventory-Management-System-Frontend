import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingService } from './loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    @if (loadingService.isLoading()) {
      <div class="loading-bar"></div>
    }
    <router-outlet></router-outlet>
  `,
  styles: [`
    .loading-bar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #8b5cf6, #3b82f6, #8b5cf6);
      background-size: 200% 100%;
      animation: slide 1s linear infinite;
      z-index: 9999;
    }

    @keyframes slide {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `]
})
export class App {
  loadingService = inject(LoadingService);
}
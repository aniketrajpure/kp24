import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HeaderComponent } from './core/components/header/header.component';
import { FooterComponent } from './core/components/footer/footer.component';
import { ConsultationModalComponent } from './shared/components/consultation-modal/consultation-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent, ConsultationModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  mouseX = signal<number>(-500);
  mouseY = signal<number>(-500);
  isPointerActive = signal<boolean>(false);
  scrollProgress = signal<number>(0);

  constructor(private router: Router) {
    // Reset scroll position on route change
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.mouseX.set(event.clientX);
    this.mouseY.set(event.clientY);
    if (!this.isPointerActive()) {
      this.isPointerActive.set(true);
    }
  }

  @HostListener('window:mouseleave')
  onMouseLeave() {
    this.isPointerActive.set(false);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      const currentProgress = (window.scrollY / totalScroll) * 100;
      this.scrollProgress.set(Math.min(100, Math.max(0, currentProgress)));
    }
  }
}


import { AfterViewInit, Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { AiWorkflowComponent } from './components/ai-workflow/ai-workflow.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { TestingComponent } from './components/testing/testing.component';
import { ContactComponent } from './components/contact/contact.component';
import { ScrollRevealDirective } from './scroll-reveal.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    AiWorkflowComponent,
    ExperienceComponent,
    SkillsComponent,
    ProjectsComponent,
    TestingComponent,
    ContactComponent,
    ScrollRevealDirective
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit {
  protected readonly title = signal('jefferson-portfolio');
  private readonly platformId = inject(PLATFORM_ID);

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const sectionId = window.location.hash.replace('#', '');
    if (!sectionId) {
      return;
    }

    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 0);
  }
}

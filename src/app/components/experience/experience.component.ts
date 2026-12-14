import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  readonly experiences = [
    {
      period: 'JAN 2025 — PRESENT',
      role: 'Full-Stack .NET Developer',
      company: 'TimeFree Innovations Inc.',
      summary:
        'Contribute to enterprise ticketing and warehouse workflows; build Angular / PrimeNG interfaces, integrate REST and GraphQL APIs, and support SQL Server reporting and backend services.',
    },
    {
      period: 'SEP 2024 — DEC 2024',
      role: 'L2 Junior Software Developer',
      company: 'Simplified Business Consultancy',
      summary:
        'C#, Blazor, and ASP.NET MVC solutions; PWAs and responsive MudBlazor interfaces; subscription billing, franchising, and e-commerce workflows.',
    },
    {
      period: 'NOV 2023 — SEP 2024',
      role: 'Junior Developer',
      company: 'Simplified Business Consultancy',
      summary:
        'Full-stack C#, Blazor, and .NET Framework development; production PWA deployed on Microsoft Azure.',
    },
  ];
}

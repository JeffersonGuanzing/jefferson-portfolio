import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  readonly skillGroups = [
    {
      name: 'Backend',
      skills: [
        'C#',
        '.NET 6/8',
        'ASP.NET Core',
        'REST APIs',
        'GraphQL (Hot Chocolate)',
        'Entity Framework Core',
        'LINQ',
      ],
    },
    {
      name: 'Frontend',
      skills: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'React',
        'Blazor',
        'PrimeNG',
        'Angular Material',
        'MudBlazor',
        'Tailwind CSS',
      ],
    },
    {
      name: 'Testing',
      skills: ['xUnit', 'Moq', 'WebApplicationFactory', 'Playwright'],
    },
    {
      name: 'Architecture',
      skills: [
        'Clean Architecture',
        'DDD',
        'CQRS',
        'MediatR',
        'SOLID',
        'transactional outbox',
        'microservices',
      ],
    },
    {
      name: 'Data',
      skills: ['SQL Server (stored procedures, query optimization)', 'PostgreSQL'],
    },
    {
      name: 'Cloud, Integrations and Tools',
      skills: [
        'Azure',
        'Keycloak',
        'JWT',
        'SignalR',
        'Stripe',
        'Xendit',
        'MassTransit',
        'RabbitMQ',
        'Azure Service Bus',
        'Git',
        'GitHub',
        'Postman',
      ],
    },
    {
      name: 'Practices',
      skills: ['Agile/Scrum', 'Spec-driven development with Claude Code'],
    },
  ];
}

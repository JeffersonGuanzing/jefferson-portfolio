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
      name: 'Backend & API',
      skills: [
        'C#',
        'ASP.NET Core',
        'ASP.NET MVC',
        'REST Web API',
        'GraphQL / Hot Chocolate',
        'EF Core',
        'LINQ',
      ],
    },
    {
      name: 'Frontend',
      skills: ['Angular', 'PrimeNG', 'React', 'TypeScript', 'JavaScript', 'Blazor', 'MudBlazor'],
    },
    {
      name: 'Data & architecture',
      skills: [
        'SQL Server',
        'PostgreSQL',
        'MySQL',
        'Clean Architecture',
        'CQRS / MediatR',
        'SOLID',
        'Transactional Outbox',
      ],
    },
    {
      name: 'Cloud, delivery & quality',
      skills: [
        'Azure',
        'Azure DevOps',
        'GitHub Actions',
        'MassTransit',
        'Azure Service Bus',
        'xUnit',
        'Moq',
        'Integration Testing',
        'Keycloak / JWT',
      ],
    },
  ];
}

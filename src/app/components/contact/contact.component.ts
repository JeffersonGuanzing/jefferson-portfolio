import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly email = 'jefferson.b.guanzing@gmail.com';
  readonly linkedIn = 'https://www.linkedin.com/in/jefferson-guanzing/';
  readonly github = 'https://github.com/JeffersonGuanzing';
}

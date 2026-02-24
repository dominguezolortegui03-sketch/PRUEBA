import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  logoUrl: string = 'https://res.cloudinary.com/dus5wg8cc/image/upload/v1771910152/ficngzb3i8tbismadjdq.jpg';
  isPaginasWebOpen: boolean = true;
  isSidebarCollapsed: boolean = false; 
}
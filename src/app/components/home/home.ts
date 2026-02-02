// src/app/components/home/home.ts (FIXED)

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // 👈 ADDED RouterLink

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink], // 👈 ADDED RouterLink
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
}
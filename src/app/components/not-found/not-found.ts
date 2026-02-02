// src/app/components/not-found/not-found.ts (FIXED)

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // 👈 ADDED RouterLink

@Component({
  selector: 'app-not-found',
  standalone: true, // 👈 Added standard standalone marker
  imports: [RouterLink], // 👈 ADDED RouterLink
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {
}
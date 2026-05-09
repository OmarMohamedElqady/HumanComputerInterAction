import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {  SidebarComponent } from "./shared/sidebar/sidebar";
import { Navbar } from "./shared/navbar/navbar";

import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, RouterLink, RouterLinkActive, SidebarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}

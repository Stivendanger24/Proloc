import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { LoginModal } from './shared/login-modal/login-modal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, Navbar, Footer, LoginModal],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  showLogin = signal(false);
  openLogin()  { this.showLogin.set(true);  }
  closeLogin() { this.showLogin.set(false); }
}

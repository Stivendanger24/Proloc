import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-modal.html',
  styleUrl: './login-modal.scss',
})
export class LoginModal {
  @Output() close = new EventEmitter<void>();
  username = '';
  password = '';
  remember = false;
  showPass = signal(false);
  togglePass() { this.showPass.update(v => !v); }
  onSubmit() { console.log('Login:', this.username); }
  onOverlayClick(e: MouseEvent) {
    if ((e.target as HTMLElement).classList.contains('login-overlay')) {
      this.close.emit();
    }
  }
}

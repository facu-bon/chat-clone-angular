import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  password = '';
  error = '';

  constructor(private router: Router) { }

  login() {
    if (this.password === 'pepe123') {
      localStorage.setItem('user', 'ok');
      this.router.navigate(['/chats']);
    } else {
      this.error = 'La contraseña incorrecta pero puede ser "pepe123"';
    }
  }
}
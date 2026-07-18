import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  user = {
    email: '',
    password: ''
  };

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login() {

  this.auth.login(this.user).subscribe({

    next: (res) => {

      if (res === 'Login Successful') {

        alert('✅ Login Successful');

        localStorage.setItem('email', this.user.email);

        this.router.navigate(['/dashboard']);

      } else {
        alert(res);
      }

    },

    error: (err) => {
      alert(err.error);
    }

  });

}
}
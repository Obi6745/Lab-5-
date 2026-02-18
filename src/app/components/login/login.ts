import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

export class User {
  username: string = '';
  password: string = '';
}

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {
  user: User = new User();

  onSubmit(): void {
    console.log('Login', this.user);
  }
}

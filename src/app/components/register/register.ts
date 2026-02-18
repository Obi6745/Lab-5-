import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

export class User {
  username: string = '';
  email: string = '';
  password: string = '';
}

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html'
})
export class Register {
  user: User = new User();

  onSubmit(): void {
    console.log('Register', this.user);
  }
}

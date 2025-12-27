import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registerForm!: FormGroup;

  constructor(private router: Router, private httpService : HttpService, private fb: FormBuilder){
    this.registerForm = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['']
    });
  }

  register(){
    if(this.registerForm.invalid){
      this.registerForm.markAllAsTouched();
      return ;
    }
    const body = this.registerForm.value;
    console.log(body);
    this.httpService.register(body).subscribe((response: any) => {
      if(response.success == true){
        localStorage.setItem('token', response.data.accessToken);
        this.router.navigate(["watchlist"]);
      }
    })
  }

}

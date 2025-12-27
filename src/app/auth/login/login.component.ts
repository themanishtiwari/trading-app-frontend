import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpService } from '../../services/http.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm!: FormGroup;

    constructor(
      private fb: FormBuilder,
      private router : Router,
      private readonly httpService: HttpService
    ){
      this.loginForm = this.fb.group({
        email:['',Validators.required],
        password: ['', Validators.required]
      });
    }

  login(){
    if(this.loginForm.invalid){
      this.loginForm.markAsTouched();
      return;
    }

    const body = this.loginForm.value;

    console.log(body);
    this.httpService.login(body).subscribe((response:any)=>{
      console.log(response);
      if(response.success === true){
        localStorage.setItem('token', response.data.accessToken);
        this.router.navigate(['watchlist']);
      }
    })


  }
}

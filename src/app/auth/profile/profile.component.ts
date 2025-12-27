import { Component } from '@angular/core';
import { NavigationComponent } from "../../common/navigation/navigation.component";
import { HttpService } from '../../services/http.service';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [NavigationComponent, RouterLink, NgIf],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

  profile: Profile = {
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    mobile: "",
    dob: "",
    occupation: "",
    bio: "",
    image: "",
  }
  constructor(private httpService: HttpService, private router: Router){}

  ngOnInit(){
    this.getProfile();
  }

  logout(){
    this.httpService.logout().subscribe((response: any) => {
      if(response.success == true){
        this.router.navigate(['']);
      }
    })
  }

  getInitials(): string {
    const first = this.profile?.firstName?.charAt(0) || '';
    const last = this.profile?.lastName?.charAt(0) || '';
    return (first + last).toUpperCase();
  }

  getProfile(){
    this.httpService.profile().subscribe((response: any) => {
      if(response.success == true){
          this.profile = response.data;
      }
    });
  }
}

interface Profile{
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  mobile: string;
  dob: string;
  occupation: string;
  bio: string;
  image: string;
}

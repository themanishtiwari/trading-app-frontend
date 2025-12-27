import { Component } from '@angular/core';
import { NavigationComponent } from "../../../common/navigation/navigation.component";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpService } from '../../../services/http.service';
import { last } from 'rxjs';
import { NgFor, NgIf } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SuccessPopupComponent } from "../../../common/success-popup/success-popup.component";

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [NavigationComponent, ReactiveFormsModule, NgIf, NgFor, RouterLink, SuccessPopupComponent],
  templateUrl: './edit-profile.component.html',
  styleUrl: './edit-profile.component.css'
})
export class EditProfileComponent {

  editProfile!: FormGroup;
  submitAttempted= false;
  showSuccessScreen = false;
  constructor(private httpService : HttpService, private fb: FormBuilder, private router: Router){
    this.editProfile = this.fb.group({
      firstName: ['', Validators.required],
      lastName: [''],
      email : ['', Validators.email],
      mobile: ['',[Validators.required, Validators.pattern('^[0-9]{10}$')]],
      occupation: [''],
      dob: [''],
      bio: [''],
      image: ['']
    });
  }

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

  selectedFile!: File;

  ngOnInit(){
    this.getPofile();
  }

  getPofile(){
    this.httpService.profile().subscribe((response:any)=>{
      if(response.success == true){
        this.profile = response.data;
        this.editProfile.patchValue({
          firstName: this.profile.firstName,
          lastName: this.profile.lastName,
          mobile: this.profile.mobile,
          email: this.profile.email,
          dob: this.profile.dob,
          occupation: this.profile.occupation,
          bio: this.profile.bio,
          image: this.profile.image
        })
      }
    });
  }

  updateProfile(){
    this.submitAttempted = true;
    if (this.editProfile.invalid) {
      this.editProfile.markAllAsTouched();
      return;
    }
    const body = this.editProfile.value;
    this.httpService.updateProfile(body).subscribe((response:any)=>{
      if(response.success == true){
        this.router.navigate(['/success'],
          {
            state: {
              redirectOn: "/profile",
            }
          })
      }
    });
  }

  onFileSelected(event: any){
    this.selectedFile = event.target.files[0];
  }

  upload(){
    const formData = new FormData();
    formData.append('file', this.selectedFile);
    this.httpService.updateProfilePicture(formData).subscribe((response: any)=>{
      if(response.success == true){
        this.router.navigate(['/success'],
          {
            state:{
              redirectOn: "profile"
            }
          }
        )
      }
    });
  }

  getFormErrors(): string[] {
  const errors: string[] = [];

  const controls = this.editProfile.controls;

  if (controls['firstName']?.errors?.['required']) {
    errors.push('First name is required');
  }

  if (controls['email']?.errors?.['required']) {
    errors.push('Email is required');
  }

  if (controls['email']?.errors?.['email']) {
    errors.push('Enter a valid email address');
  }

  if (controls['mobile']?.errors?.['required']) {
    errors.push('Mobile number is required');
  }

  if (controls['mobile']?.errors?.['pattern']) {
    errors.push('Mobile number must be 10 digits');
  }

  return errors;
}


getInitials(): string {
    const first = this.profile?.firstName?.charAt(0) || '';
    const last = this.profile?.lastName?.charAt(0) || '';
    return (first + last).toUpperCase();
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

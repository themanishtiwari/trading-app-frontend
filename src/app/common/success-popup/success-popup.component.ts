import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-success-popup',
  standalone: true,
  imports: [NgIf],
  templateUrl: './success-popup.component.html',
  styleUrl: './success-popup.component.css'
})
export class SuccessPopupComponent {

  constructor(private router: Router){}

  showLoader = false;
  showSuccessTick = false;
  redirectOn = '';

  ngOnInit(){
    const navigation = history.state;
    this.redirectOn = navigation.redirectOn;
    this.showSuccessScreen(this.redirectOn);
  }
  
  showSuccessScreen(redirectOn: string){
    this.showLoader = true;

    // Step 2: Show success tick after loader
    setTimeout(() => {
      this.showLoader = false;
      this.showSuccessTick = true;
    }, 1200); 

    // Step 3: Redirect after 5 sec total
    setTimeout(() => {
      this.router.navigate([redirectOn]);
    }, 4000);
  }

}

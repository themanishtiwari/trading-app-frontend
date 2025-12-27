import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationComponent } from "../../common/navigation/navigation.component";
import { Router, RouterLink } from "@angular/router";
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-add-fund',
  standalone: true,
  imports: [NgClass, NgIf, FormsModule, NavigationComponent, RouterLink],
  templateUrl: './add-fund.component.html',
  styleUrl: './add-fund.component.css'
})
export class AddFundComponent {

  constructor(private httpService: HttpService, private router: Router){}

  addFundAmount : number = 0;
  selectedPaymentMethod: string= "";

  errorMessage: string = "";
  showMessageFlag: boolean = false;
  body: any = {};

  addFunds(){
    const body = {
        amount : this.addFundAmount
      };
    this.httpService.addFund(body).subscribe({
      next: (response: any)=>{
        if(response.success == true){
          
          this.router.navigate(['/success'],
          {
            state: {
              redirectOn: "/view-balance",
            }
          })
        }
      },
      error: (err)=>{
        if(err.error && err.error.message){
          this.showErrorMessage(err.error.message);
        }else {
            this.router.navigate(['/error-page']);
          }
      }
    })
  }

  showErrorMessage(errorMessage: string){
    this.errorMessage = errorMessage;
    this.showMessageFlag = true;
    setTimeout(() => {
      this.showMessageFlag = false;
      this.errorMessage = '';
    }, 5000);
  }

}

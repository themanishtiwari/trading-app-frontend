import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-withdraw-fund',
  standalone: true,
  imports: [NgClass, NgIf, FormsModule, RouterLink],
  templateUrl: './withdraw-fund.component.html',
  styleUrl: './withdraw-fund.component.css'
})
export class WithdrawFundComponent {

  constructor(private httpService: HttpService, private router : Router){}

  withdrawAmount: number = 0;
  availableFund: number = 0;
  errorMessage: string = "";
  showMessageFlag: boolean = false;
  body: any = {};

  withdrawFund(){
    const body = {
        amount : this.withdrawAmount
      };
    this.httpService.withdrawFund( body).subscribe({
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

  ngOnInit(){
    this.availableBalance();
  }

  availableBalance(){
    this.httpService.availableFund().subscribe((response: any)=>{
      if(response.success == true){
        this.availableFund = response.data.amount ?? 0;
      }
    });
  }

}

import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { NavigationComponent } from "../../common/navigation/navigation.component";
import { HttpService } from '../../services/http.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-view-balance',
  standalone: true,
  imports: [NgClass, NgFor, NgIf, NavigationComponent, RouterLink],
  templateUrl: './view-balance.component.html',
  styleUrl: './view-balance.component.css'
})
export class ViewBalanceComponent {

  constructor(private httpService: HttpService){}

  showBalance: boolean = true;
  availableFund: number = 0;
  transactions: Transaction[] = [];

  toggleBalance(): void {
    this.showBalance = !this.showBalance;
  }

  ngOnInit(){
    this.availableBalance();
    this.transactionsHistory();
  }

  availableBalance(){
    this.httpService.availableFund().subscribe((response: any)=>{
      if(response.success == true){
        this.availableFund = response.data.amount ?? 0;
      }
    });
  }

  transactionsHistory(){
    this.httpService.transactionsHistory().subscribe((response: any)=>{
      if(response.success == true){
        this.transactions = response.data;
      }
    });
  }
}

interface Transaction{
  userId: number;
  type: number ;
  amount: number;
  remark: string;
}

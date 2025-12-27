import { NgClass, NgForOf, NgIf} from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { NavigationComponent } from '../../common/navigation/navigation.component';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [NgClass,NgIf, NgForOf, NavigationComponent],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css'
})
export class PortfolioComponent {

  constructor(private httpService:HttpService){}
  
  portfolio : Portfolio ={
    invested: 0,
    currentValue: 0,
    pl: 0,
    plPercent: 0,
    dayPl: 0,
    dayPercentChange: 0,
    stocks: []
  }


  ngOnInit(){
    this.getPortfolio();
  }

  getPortfolio(){
    this.httpService.portfolio().subscribe((response:any)=>{
      if(response.success == true){
        this.portfolio = response.data;
      }
    });
  }

  showBalance: boolean = true;

  toggleBalance(): void {
    this.showBalance = !this.showBalance;
  }




  get formattedPnL(): string {
    const pnl = Math.abs(this.portfolio.pl).toLocaleString('en-IN', { minimumFractionDigits: 2 });
    const sign = this.portfolio.pl >= 0 ? '+' : '';
    const percent = this.portfolio.plPercent.toFixed(2);

    return `₹${pnl} (${sign}${percent}%)`;
  }

}

interface Portfolio{
  invested: number;
  currentValue: number;
  pl: number;
  plPercent: number;
  dayPl: number;
  dayPercentChange: number;
  stocks: Stock[];
}

interface Stock {
  name: string;
  quantity: number;
  ltp: number;
  averagePrice: number;
  invested: number;
  currentValue: number;
  pl: number;
  plPercent: number;

}

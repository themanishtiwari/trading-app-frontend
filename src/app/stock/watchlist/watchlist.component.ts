import { Component, OnInit } from '@angular/core';
import { NgClass, NgIf, NgForOf } from '@angular/common';
import { NavigationComponent } from "../../common/navigation/navigation.component";
import { HttpService } from '../../services/http.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-watchlist',
  standalone: true,
  imports: [NgClass, NgIf, NgForOf, NavigationComponent],
  templateUrl: './watchlist.component.html',
  styleUrl: './watchlist.component.css'
})
export class WatchlistComponent {

  constructor(private httpService:HttpService, private router: Router){}
  watchlistStocks: Stock[] = [];

  ngOnInit(): void{
    this.refreshStockPrice();
    this.getWatchlist();
  }

  getWatchlist(){
    this.httpService.getStockList().subscribe((response:any) => {
      if(response.success == true){
        if (response.success && Array.isArray(response.data)) {
        this.watchlistStocks = response.data;
      } else {
        this.router.navigate(['/error-page']);
      }
      }
    } );

  }

  refreshStockPrice(){
    this.httpService.refreshStockPrice().subscribe();
  }

  openBuySell(symbol : string){
    this.router.navigate([`view-stock`],
      { queryParams: {symbol: symbol}}
    );
  }


}

interface Stock {
  name: string;
  symbol: string;
  price: number | null;
  low: number | null;
  high: number | null;
  change: number | null;
  percentChange: number | null;
}

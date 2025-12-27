import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpService } from '../../services/http.service';
import { NgClass, NgIf } from '@angular/common';
import { FormsModule, NgForm, NgModel } from '@angular/forms';

@Component({
  selector: 'app-view-stock',
  standalone: true,
  imports: [NgIf, NgClass, FormsModule, RouterLink],
  templateUrl: './view-stock.component.html',
  styleUrl: './view-stock.component.css'
})
export class ViewStockComponent {

    orderType: string = "BUY";
    orderMode: string = "MARKET";
    quantity: number  = 0;
    errorMessage: string = "";
    showMessageFlag: boolean = false;

  constructor(private activatedRoute: ActivatedRoute, private httpService: HttpService, private router: Router){
    this.activatedRoute = activatedRoute;
    this.httpService = httpService;
  }

  stockSymbol: string = "";
  
  stock: Stock = {
    name: "",
    symbol: "",
    price: 0,
    low: 0,
    high: 0,
    change: 0,
    percentChange: 0,
  }


  q = this.activatedRoute.snapshot.queryParamMap;
  symbol = this.q.get('symbol');


  ngOnInit(){
    if(this.symbol != null){
      this.stockSymbol = this.symbol;
      this.viewStock(this.symbol);
    }
  }

  viewStock(symbol: string){
    this.httpService.viewStock(symbol).subscribe({
      next: (response: any) => {
      if (response.success === true) {
        this.stock = response.data;
      } else {
        this.router.navigate(['/error-page']);
      }
    },
    error: (err: any) => {
      this.router.navigate(['/error-page']); 
    }
  });
  }


  placeOrder(){
    const order: Order = {
      stock: this.stockSymbol,
      quantity: this.quantity
    };
    if(this.orderType == 'BUY'){
      this.buyStock(order);
    }
    else if(this.orderType == 'SELL'){
      this.sellStock(order);
    }else{
      this.router.navigate(['/error-page']);
    }
  }

  buyStock(order: Order){
    this.httpService.buyStock(order).subscribe({
        next: (response: any) => {
          if(response.success == true){
            console.log(response.message);
            this.router.navigate(['/success'], {
              state: {
                redirectOn: "/portfolio",
              }
            })
          }else if(response.success == false){
            this.showErrorMessage(response.message);
          }else{
            this.router.navigate(['/error-page']);
          }
        },
        error: (err) => {
          if (err.error && err.error.message) {
            this.showErrorMessage(err.error.message);
          } else {
            // only redirect when server failed, not validation
            this.router.navigate(['/error-page']);
          }
        }
      });
  }

  sellStock(order: Order){
    this.httpService.sellStock(order).subscribe({
        next: (response: any) => {
          if(response.success == true){
            console.log(response.message);
            this.router.navigate(['/success'], {
              state: {
                redirectOn: "/portfolio",
              }
            });
          }else if(response.success == false){
            this.showErrorMessage(response.message);
          }else{
            this.router.navigate(['/error-page']);
          }
        },
        error: (err) => {
          if (err.error && err.error.message) {
            this.showErrorMessage(err.error.message);
          } else {
            // only redirect when server failed, not validation
            this.router.navigate(['/error-page']);
          }
        }
      });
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



interface Order{
    "stock": string;
    "quantity": number;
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
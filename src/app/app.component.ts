import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'financial-tracker-fe';
  
  activeTab: string = 'watchlist';
  showBalance: boolean = true;
  Math = Math;
  selectedStock: Stock | null = null;
  orderType: string = 'BUY';
  quantity: number = 1;
  orderMode: string = 'MARKET';
  
  loginData: LoginData = {
    userId: '',
    password: '',
    pin: ''
  };

  watchlistStocks: Stock[] = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2456.75, change: 23.45, changePercent: 0.96, high: 2460.20, low: 2430.50 },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3678.90, change: -15.30, changePercent: -0.41, high: 3695.00, low: 3670.20 },
    { symbol: 'INFY', name: 'Infosys Limited', price: 1534.20, change: 8.75, changePercent: 0.57, high: 1540.00, low: 1525.00 },
    { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1645.50, change: 12.30, changePercent: 0.75, high: 1650.00, low: 1632.00 },
    { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 987.65, change: -5.45, changePercent: -0.55, high: 995.00, low: 985.20 },
  ];

  holdings: Holding[] = [
    { symbol: 'RELIANCE', qty: 10, avgPrice: 2380.50, ltp: 2456.75, invested: 23805, current: 24567.50, pnl: 762.50, pnlPercent: 3.20 },
    { symbol: 'TCS', qty: 5, avgPrice: 3620.00, ltp: 3678.90, invested: 18100, current: 18394.50, pnl: 294.50, pnlPercent: 1.63 },
    { symbol: 'INFY', qty: 15, avgPrice: 1520.00, ltp: 1534.20, invested: 22800, current: 23013, pnl: 213, pnlPercent: 0.93 },
    { symbol: 'HDFCBANK', qty: 8, avgPrice: 1680.00, ltp: 1645.50, invested: 13440, current: 13164, pnl: -276, pnlPercent: -2.05 },
  ];

  transactions: Transaction[] = [
    { type: 'Credit', amount: 10000, date: '15 Nov 2025', status: 'Success' },
    { type: 'Debit', amount: 5000, date: '12 Nov 2025', status: 'Success' },
    { type: 'Credit', amount: 25000, date: '08 Nov 2025', status: 'Success' },
  ];

  get totalInvested(): number {
    return this.holdings.reduce((sum, h) => sum + h.invested, 0);
  }

  get totalCurrent(): number {
    return this.holdings.reduce((sum, h) => sum + h.current, 0);
  }

  get totalPnL(): number {
    return this.totalCurrent - this.totalInvested;
  }

  get totalPnLPercent(): number {
    return (this.totalPnL / this.totalInvested) * 100;
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  toggleBalance(): void {
    this.showBalance = !this.showBalance;
  }

  login(): void {
    // Handle login logic here
    console.log('Login attempted with:', this.loginData);
    this.activeTab = 'watchlist';
  }

  openBuySell(stock: Stock): void {
    this.selectedStock = stock;
    this.activeTab = 'buysell';
  }

  placeOrder(): void {
    console.log('Order placed:', {
      stock: this.selectedStock?.symbol,
      type: this.orderType,
      quantity: this.quantity,
      mode: this.orderMode
    });
    alert(`${this.orderType} order placed for ${this.quantity} shares of ${this.selectedStock?.symbol}`);
    this.activeTab = 'watchlist';
  }
}


    


interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
}

interface Holding {
  symbol: string;
  qty: number;
  avgPrice: number;
  ltp: number;
  invested: number;
  current: number;
  pnl: number;
  pnlPercent: number;
}

interface Transaction {
  type: string;
  amount: number;
  date: string;
  status: string;
}

interface LoginData {
  userId: string;
  password: string;
  pin: string;
}
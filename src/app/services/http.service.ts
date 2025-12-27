import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment/environment'

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  constructor(private http:HttpClient) {}

  baseUrl = environment.baseUrl;

  login(body: any){
    return this.http.post(`${this.baseUrl}/auth/login` , body);
  }

  register(body: any){
    return this.http.post(`${this.baseUrl}/auth/register`, body);
  }

  getStockList(){
    return this.http.get(`${this.baseUrl}/stock/list`);
  }

  refreshStockPrice(){
    return this.http.get(`${this.baseUrl}/stock/price/refresh`);
  }

  portfolio(){
    return this.http.get(`${this.baseUrl}/portfolio`);
  }

  availableFund(){
    return this.http.get(`${this.baseUrl}/available-fund`);
  }

  addFund(body: any){
    return this.http.post(`${this.baseUrl}/add-fund`, body);
  }

  withdrawFund(body: any){
    return this.http.post(`${this.baseUrl}/withdraw-fund`, body);
  }

  transactionsHistory(){
    return this.http.get(`${this.baseUrl}/transaction-history`)
  }

  viewStock(symbol: string){
    return this.http.get(`${this.baseUrl}/stock?symbol=${symbol}`)
  }

  buyStock(body: any){
    return this.http.post(`${this.baseUrl}/stock/buy`, body);
  }

  sellStock(body: any){
    return this.http.post(`${this.baseUrl}/stock/sell`, body);
  }

  profile(){
    return this.http.get(`${this.baseUrl}/auth/profile`);
  }

  logout(){
    return this.http.post(`${this.baseUrl}/auth/logout`, null);
  }

  updateProfile(body: any){
    return this.http.post(`${this.baseUrl}/auth/update-profile`, body);
  }

  updateProfilePicture(body: any){
    return this.http.post(`${this.baseUrl}/auth/update-profile-picture`, body);
  }
  
}

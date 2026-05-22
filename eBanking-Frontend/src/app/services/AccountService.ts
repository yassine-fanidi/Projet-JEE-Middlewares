import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountDetails } from '../models/AccountModel';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  backendHost:string = "http://localhost:8085";
  constructor(private http:HttpClient) {
  }

  public getAccount(accountId: string, page: number, size: number):Observable<AccountDetails>{
    size=2;
    return this.http.get<AccountDetails>(this.backendHost+"/accounts/"+accountId+"/pageOperations?page="+page+"&size="+size);
  }
}

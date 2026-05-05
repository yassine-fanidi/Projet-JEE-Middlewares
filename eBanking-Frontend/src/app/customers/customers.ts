import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { CustomerService } from '../services/CustomerService';
import { CustomerModel } from '../models/CustomerModel';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-customers',
  imports: [AsyncPipe, ReactiveFormsModule],
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers implements OnInit {
  customers$: Observable<Array<CustomerModel>> | undefined;
  errorMessage!: string;
  searchFormGroup: FormGroup | undefined;
  constructor(
    private customerService: CustomerService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.searchFormGroup = this.fb.group({
      keyword: this.fb.control(""),
    });
    this.handleSearchCustomers();
    // this.customers$ = this.customerService.getCustomers().pipe(
    //   catchError((err) => {
    //     this.errorMessage = err.message;
    //     return throwError(err);
    //   }),
    // );
  }

  handleSearchCustomers(){
    let kw = this.searchFormGroup?.value.keyword;
    this.customers$ = this.customerService.searchCustomers(kw).pipe(
      catchError((err) => {
        this.errorMessage = err.message;
        return throwError(err);
      }),
    )
  }
}

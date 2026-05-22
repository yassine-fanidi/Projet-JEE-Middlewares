import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { CustomerService } from '../services/CustomerService';
import { CustomerModel } from '../models/CustomerModel';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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
    private router : Router,
    private cdr: ChangeDetectorRef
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

  handleDeleteCustomer(c : CustomerModel) {
    let conf = confirm("Are you sure ?");
    if(!conf) return;
    this.customerService.deleteCustomer(c.id).subscribe({
      next: (resp) => {
        this.handleSearchCustomers();
        this.cdr.detectChanges();
        // this.customers$ = this.customers$?.pipe(
        //   map(data => {
        //     let index = data.indexOf(c);
        //     data.slice(index,1);
        //     return data;
        //   })
        // )
        // this.customers$ = this.customers$?.pipe(
        //   map(data => data.filter(customer => customer.id !== c.id))
        // );
      },
      error: err => {
        console.log(err);
      }
    })
  }

  handleCustomerAccounts(customer: CustomerModel) {
    this.router.navigateByUrl("/admin/customer-accounts/"+customer.id, {state: customer});
  }
}

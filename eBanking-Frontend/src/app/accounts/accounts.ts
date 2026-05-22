import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AccountService } from '../services/AccountService';
import { AccountDetails } from '../models/AccountModel';
import { catchError, Observable, throwError } from 'rxjs';
import { AsyncPipe, DatePipe, DecimalPipe, JsonPipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-accounts',
  imports: [ReactiveFormsModule, AsyncPipe, DecimalPipe, DatePipe, NgClass, JsonPipe],
  templateUrl: './accounts.html',
  styleUrl: './accounts.css',
})
export class Accounts implements OnInit {
  getPagesArray(totalPages: number): number[] {
    return Array.from({ length: totalPages }, (_, i) => i);
  }
  accountFormGroup!: FormGroup;
  currentPage: number = 0;
  pageSize: number = 5;
  account$!: Observable<AccountDetails>;
  operationFormGroup!: FormGroup;
  errorMessage!: string;

  constructor(
    private fb: FormBuilder,
    private accountService: AccountService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.accountFormGroup = this.fb.group({
      accountId: this.fb.control(''),
    });
    this.operationFormGroup = this.fb.group({
      operationType: this.fb.control(null),
      amount: this.fb.control(0),
      description: this.fb.control(null),
      accountDestination: this.fb.control(null),
    });
  }

  handleSearchAccount() {
    let accountId = this.accountFormGroup.value.accountId;
    this.account$ = this.accountService.getAccount(accountId, this.currentPage, this.pageSize).pipe(
      catchError(err => {
        this.errorMessage = err.messsage;
        return throwError(err);
      })
    );
  }

  gotToPage(page: number) {
    this.currentPage = page;
    this.handleSearchAccount();
  }

  handleAccountOperation() {
    let accountId : string = this.accountFormGroup.value.accountId;
    let operationType = this.operationFormGroup.value.operationType;
    let amount:number = this.operationFormGroup.value.amount;
    let description:string = this.operationFormGroup.value.description;
    let accountDestination:string = this.operationFormGroup.value.accountDestination;
    if(operationType == "DEBIT"){
      this.accountService.debit(accountId,amount,description).subscribe({
        next: (data)=>{
          alert("Success Debit");
          this.handleSearchAccount();
          this.cdr.detectChanges();
        },
        error: (err)=>{
          console.log(err);
        }
      });
    }
    else if(operationType == "CREDIT"){
      this.accountService.credit(accountId,amount,description).subscribe({
        next: (data)=>{
          alert("Success Credit");
          this.handleSearchAccount();
          this.cdr.detectChanges();
        },
        error: (err)=>{
          console.log(err);
        }
      });

    }else if (operationType == "TRANSFER"){
      this.accountService.transfer(accountId,accountDestination,amount,description).subscribe({
        next: (data)=>{
          alert("Success Transfer");
          this.handleSearchAccount();
          this.cdr.detectChanges();
        },
        error: (err)=>{
          console.log(err);
        }
      });
    }
    this.operationFormGroup.reset();
  }
}

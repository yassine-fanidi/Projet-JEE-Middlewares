import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AccountService } from '../services/AccountService';
import { AccountDetails } from '../models/AccountModel';
import { Observable } from 'rxjs';
import { AsyncPipe, DatePipe, DecimalPipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-accounts',
  imports: [ReactiveFormsModule, AsyncPipe, DecimalPipe, DatePipe, NgClass],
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

  constructor(
    private fb: FormBuilder,
    private accountService: AccountService,
  ) {}

  ngOnInit(): void {
    this.accountFormGroup = this.fb.group({
      accountId: this.fb.control(''),
    });
  }

  handleSearchAccount() {
    let accountId = this.accountFormGroup.value.accountId;
    this.account$ = this.accountService.getAccount(accountId, this.currentPage, this.pageSize);
  }

  gotToPage(page: number) {
    this.currentPage = page;
    this.handleSearchAccount();
  }
}

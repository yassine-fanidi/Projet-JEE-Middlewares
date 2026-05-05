import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-customers',
  imports: [AsyncPipe],
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers implements OnInit {
  customers$: Observable<any> | undefined;
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.customers$ = this.http.get('http://localhost:8085/customers');
  }
}

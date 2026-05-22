import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerModel } from '../models/CustomerModel';

@Component({
  selector: 'app-customer-accounts',
  imports: [],
  templateUrl: './customer-accounts.html',
  styleUrl: './customer-accounts.css',
})
export class CustomerAccounts implements OnInit {
  customerId! : string;
  customer!:CustomerModel;
  constructor(private route: ActivatedRoute, private router:Router) {
    this.customer=this.router.getCurrentNavigation()?.extras.state as CustomerModel;
  }
  ngOnInit() {
    this.customerId = this.route.snapshot.params['id'];
  }
}

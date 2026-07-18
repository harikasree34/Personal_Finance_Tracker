import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { NavbarComponent } from '../navbar/navbar';
import { SidebarComponent } from '../sidebar/sidebar';
import { TransactionService } from '../../services/transaction';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css'
})
export class TransactionsComponent implements OnInit {

  transactions: any[] = [];

  transaction: any = {
    type: '',
    category: '',
    amount: '',
    date: '',
    description: ''
  };

  isEdit = false;
  editId = 0;

  constructor(
  private service: TransactionService,
  private router: Router
) {}
  ngOnInit() {
    this.loadTransactions();
  }

  loadTransactions() {

  this.service.getTransactions().subscribe({

    next: (data) => {

      console.log("Transactions:", data);

      this.transactions = [...data];

    },

    error: (err) => {
      console.log(err);
    }

  });

}

  saveTransaction() {
    this.service.addTransaction(this.transaction).subscribe(() => {
      alert('Transaction Added Successfully');
      this.transaction = {
        type: '',
        category: '',
        amount: '',
        date: '',
        description: ''
      };
      this.loadTransactions();
      
      this.router.navigate(['/reports']);
      
    });
  }

  editTransaction(t: any) {
    this.transaction = { ...t };
    this.editId = t.id;
    this.isEdit = true;
  }

  updateTransaction() {
    this.service.updateTransaction(this.editId, this.transaction).subscribe(() => {
      alert('Transaction Updated Successfully');
      this.isEdit = false;
      this.transaction = {
        type: '',
        category: '',
        amount: '',
        date: '',
        description: ''
      };
      this.loadTransactions();
    });
  }

  deleteTransaction(id: number) {
    if (confirm('Delete this transaction?')) {
      this.service.deleteTransaction(id).subscribe(() => {
        alert('Transaction Deleted Successfully');
        this.loadTransactions();
      });
    }
  }
 
}

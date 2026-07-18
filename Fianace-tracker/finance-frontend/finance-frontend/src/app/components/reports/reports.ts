import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NavbarComponent } from '../navbar/navbar';
import { SidebarComponent } from '../sidebar/sidebar';
import { TransactionService } from '../../services/transaction';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class ReportsComponent implements OnInit {

  transactions: any[] = [];

  totalIncome = 0;
  totalExpense = 0;
  balance = 0;

  constructor(private service: TransactionService) {}

  ngOnInit(): void {
    this.loadReport();
  }

  loadReport() {

  this.service.getTransactions().subscribe({

    next: (data) => {

      console.log("Report Data:", data);

      this.transactions = [...data];

      this.totalIncome = 0;
      this.totalExpense = 0;

      this.transactions.forEach(t => {

        if (t.type === "Income") {
          this.totalIncome += Number(t.amount);
        } else if (t.type === "Expense") {
          this.totalExpense += Number(t.amount);
        }

      });

      this.balance = this.totalIncome - this.totalExpense;

      console.log(this.totalIncome);
      console.log(this.totalExpense);
      console.log(this.balance);

    },

    error: (err) => {
      console.log(err);
    }

  });

}

  // 👇 ADD THESE METHODS HERE

  downloadPDF() {

    const doc = new jsPDF();

    autoTable(doc, {
      head: [['Date','Category','Type','Amount','Description']],
      body: this.transactions.map(t => [
        t.date,
        t.category,
        t.type,
        t.amount,
        t.description
      ])
    });

    doc.save('FinanceReport.pdf');

  }

  downloadCSV() {

    let csv = 'Date,Category,Type,Amount,Description\n';

    this.transactions.forEach(t => {
      csv += `${t.date},${t.category},${t.type},${t.amount},${t.description}\n`;
    });

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;'
    });

    saveAs(blob, 'FinanceReport.csv');

  }

}
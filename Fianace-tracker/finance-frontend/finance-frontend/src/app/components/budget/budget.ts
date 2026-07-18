import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NavbarComponent } from '../navbar/navbar';
import { SidebarComponent } from '../sidebar/sidebar';

import { BudgetService } from '../../services/budget';

@Component({
  selector: 'app-budget',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './budget.html',
  styleUrl: './budget.css'
})
export class BudgetComponent implements OnInit {

  budgets: any[] = [];

  budget: any = {
    month: '',
    amount: ''
  };

  isEdit = false;
  editId = 0;

  constructor(private service: BudgetService) {}

  ngOnInit(): void {
    this.loadBudgets();
  }

  loadBudgets() {
    this.service.getBudgets().subscribe(data => {
      this.budgets = data;
    });
  }

  saveBudget() {

    this.service.addBudget(this.budget).subscribe(() => {

      alert("Budget Saved Successfully");

      this.budget = {
        month: '',
        amount: ''
      };

      this.loadBudgets();

    });

  }

  editBudget(b: any) {

    this.budget = { ...b };

    this.editId = b.id;

    this.isEdit = true;

  }

  updateBudget() {

    this.service.updateBudget(this.editId, this.budget).subscribe(() => {

      alert("Budget Updated Successfully");

      this.isEdit = false;

      this.budget = {
        month: '',
        amount: ''
      };

      this.loadBudgets();

    });

  }

  deleteBudget(id: number) {

    if (confirm("Delete Budget?")) {

      this.service.deleteBudget(id).subscribe(() => {

        alert("Budget Deleted Successfully");

        this.loadBudgets();

      });

    }

  }

}
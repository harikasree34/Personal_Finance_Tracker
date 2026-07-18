import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar';
import { SidebarComponent } from '../sidebar/sidebar';
import { AuthService } from '../../services/auth';
import { DashboardService } from '../../services/dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NavbarComponent, SidebarComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  user: any = {};

  dashboard: any = {
    income: 0,
    expense: 0,
    balance: 0,
    transactions: 0
  };

  constructor(
    private auth: AuthService,
    private dashboardService: DashboardService
  ) {}

  ngOnInit(): void {

  alert("Dashboard Loaded");

  this.user = {
    name: " HARIKA SREESAILAM"
  };

  this.dashboard = {
    income: 50000,
    expense: 10000,
    balance: 40000,
    transactions: 5
  };

}
}
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit {

  user:any={};

  constructor(
    private auth:AuthService,
    private router:Router
  ){}

  ngOnInit(){

    const email=localStorage.getItem("email");

    if(email){

      this.auth.getUser(email).subscribe(data=>{
        this.user=data;
      });

    }

  }

  logout(){

    localStorage.clear();

    this.router.navigate(['/login']);

  }

}
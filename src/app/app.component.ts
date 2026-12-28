import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Email_Web_Application_Frontend';
  constructor(private router:Router){}
  toCompose(){
    this.router.navigate(['compose']);
  }
}

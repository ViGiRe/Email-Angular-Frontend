import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmailComposeComponent } from './email-compose/email-compose.component';

const routes: Routes = [
  {
    path:'compose',component:EmailComposeComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

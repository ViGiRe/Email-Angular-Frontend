import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommonServiceService {
  url:string="http://localhost:8080/";
  constructor(private http:HttpClient) { }

  postEmail(emailSender:any){
    return this.http.post(this.url+"send",emailSender);
  }

  postEmailAttachment(emailSender:any){
    return this.http.post(this.url+"emailwithattachment",emailSender);
  }
}

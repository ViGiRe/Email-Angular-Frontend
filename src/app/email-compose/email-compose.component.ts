import { Component, OnInit } from '@angular/core';
import { FormBuilder,FormGroup } from '@angular/forms';
import { CommonServiceService } from '../shared/common-service.service';

@Component({
  selector: 'app-email-compose',
  templateUrl: './email-compose.component.html',
  styleUrls: ['./email-compose.component.css']
})
export class EmailComposeComponent implements OnInit {

  constructor(private fb:FormBuilder,private cs:CommonServiceService) { }
  composeForm:FormGroup;
  ngOnInit(): void {
    this.composeForm=this.fb.group({
      fromEmail:[''],
      toEmail:[''],
      subject:[''],
      textBody:['']
    })
  }

  selectAttachment:any;
  onSelectedFile(event:any){
  this.selectAttachment=event.target.files[0];
  }

  OnSubmit(){
    const emailSender=JSON.stringify(this.composeForm.value)
    const es=new FormData();
    es.append("attachment",this.selectAttachment);
    es.append("email",emailSender);
    this.cs.postEmailAttachment(es).subscribe();
  }
}

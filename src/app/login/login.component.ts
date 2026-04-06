import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm:FormGroup;
  submitted:boolean=false
  constructor(private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password:['',[Validators.required, Validators.minLength(6)]]
    })
  }
  get f(){
    return this.loginForm.controls
  }
  submitForm(){
    this.submitted = true;
    if(this.loginForm.invalid){
      return
    }
    document.getElementById('loginForm1').style.display='none'
    document.getElementById('hi').innerHTML ="hello world"
    console.log(this.loginForm.value, 'form value')
    this.router.navigate(['home'])
    this.loginForm.reset()
  }
}

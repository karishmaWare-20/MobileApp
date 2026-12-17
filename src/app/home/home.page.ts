import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { IonContent } from '@ionic/angular';


@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ CommonModule,
    ReactiveFormsModule,
    IonContent],
})
export class HomePage {
  constructor() {}
    private fb = inject(FormBuilder);

  showPassword = false;
  submitted = false;

  loginForm = this.fb.group({
    email: ['', [
      Validators.required,
      Validators.email
    ]],
    password: ['', [
      Validators.required,
      Validators.minLength(6)
    ]]
  });

  get f() {
    return this.loginForm.controls;
  }

  onLogin() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const loginData = this.loginForm.getRawValue();

    console.log('Login data:', loginData);

    // Next step: call Node.js login API
  }
}

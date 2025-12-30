import {Component, signal, computed, inject} from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from './user.service';
import { CommonModule } from '@angular/common';
// models/user.model.ts
export interface User {
  id?: number;
  name: string;
  email: string;
  password: string;
  age: number;
  termsAccepted: boolean;
}

export interface UserForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: number;
  termsAccepted: boolean;
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
   imports: [CommonModule, ReactiveFormsModule],
  standalone: true
})
export class AppComponent {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  
  // Form state signal
  formSubmitted = signal(false);
  
  // Password match kontrolü için computed signal
  passwordsMatch = computed(() => {
    const password = this.userForm.get('password')?.value;
    const confirmPassword = this.userForm.get('confirmPassword')?.value;
    return password === confirmPassword;
  });
  
  // Form valid durumu için computed signal
  isFormValid = computed(() => {
    return this.userForm.valid && this.passwordsMatch();
  });
  
  // Reactive Form
  userForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
    age: [18, [Validators.required, Validators.min(18), Validators.max(100)]],
    termsAccepted: [false, [Validators.requiredTrue]]
  });
  
  // Form kontrolüne kolay erişim
  get f() {
    return this.userForm.controls;
  }
  
  // Form submit
  onSubmit() {
    this.formSubmitted.set(true);
    
    if (this.userForm.valid && this.passwordsMatch()) {
      const formData: UserForm = this.userForm.value;
      this.userService.addUser(formData);
      this.resetForm();
    }
  }
  
  // Formu sıfırla
  resetForm() {
    this.userForm.reset({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      age: 18,
      termsAccepted: false
    });
    this.formSubmitted.set(false);
  }
}
// services/user.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { User, UserForm } from './app.component';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Users listesini signal olarak tanımla
  private users = signal<User[]>([]);
  
  // Computed signal: Kullanıcı sayısı
  userCount = computed(() => this.users().length);
  
  // Computed signal: Ortalama yaş
  averageAge = computed(() => {
    const userList = this.users();
    if (userList.length === 0) return 0;
    const totalAge = userList.reduce((sum, user) => sum + user.age, 0);
    return totalAge / userList.length;
  });

  // Kullanıcı ekleme metodu
  addUser(userData: UserForm) {
    const newUser: User = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      age: userData.age,
      termsAccepted: userData.termsAccepted
    };
    
    // Signal'i güncelle
    this.users.update(users => [...users, newUser]);
  }

  // Kullanıcıları getir
  getUsers() {
    return this.users.asReadonly();
  }

  // Kullanıcı sil
  deleteUser(id: number) {
    this.users.update(users => users.filter(user => user.id !== id));
  }
}
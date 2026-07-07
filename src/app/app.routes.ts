import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';
import { InventoryComponent } from './inventory.component';
import { UploadComponent } from './upload.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'inventory', component: InventoryComponent },
  { path: '**', redirectTo: '/login' },
  { path: 'upload', component: UploadComponent }
];

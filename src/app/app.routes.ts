import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { EmployeeDirectory } from './components/employee-directory/employee-directory';
import { About } from './components/about/about';
import { ProductsServices } from './components/products-services/products-services';
import { NotFound } from './components/not-found/not-found';


export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'employees', component: EmployeeDirectory },
    { path: 'about', component: About },
    { path: 'services', component: ProductsServices },
    
  
    { path: '', redirectTo: '/home', pathMatch: 'full' },
  
    { path: '**', component: NotFound }
];
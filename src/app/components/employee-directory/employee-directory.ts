// src/app/components/employee-directory/employee-directory.ts (FIXED & ENHANCED)

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; // 👈 NEW: Import FormsModule for ngModel

@Component({
  selector: 'app-employee-directory',
  standalone: true,
  imports: [CommonModule, FormsModule], // 👈 ADDED FormsModule
  templateUrl: './employee-directory.html',
  styleUrl: './employee-directory.css',
})
export class EmployeeDirectory {

  searchTerm: string = ''; // 👈 NEW: Property for the search input
  showHighEarners = false; 

  employees = [
    { number: 1001, fullName: 'Alice Johnson', gender: 'F', email: 'alice.j@corp.com', status: 'Active', salary: 60000 },
    { number: 1002, fullName: 'Bob Smith', gender: 'M', email: 'bob.s@corp.com', status: 'Inactive', salary: 75000 },
    { number: 1003, fullName: 'Charlie Brown', gender: 'M', email: 'charlie.b@corp.com', status: 'Active', salary: 90000 },
    { number: 1004, fullName: 'Diana Prince', gender: 'F', email: 'diana.p@corp.com', status: 'On Leave', salary: 55000 },
    { number: 1005, fullName: 'Eve Harrington', gender: 'F', email: 'eve.h@corp.com', status: 'Active', salary: 110000 },
  ];

  toggleHighEarners() {
    this.showHighEarners = !this.showHighEarners;
  }
  
  // 👈 NEW: Getter to filter employees based on search term
  get filteredEmployees() {
    if (!this.searchTerm.trim()) {
      return this.employees;
    }
    
    const term = this.searchTerm.toLowerCase().trim();
    
    return this.employees.filter(emp => 
      emp.fullName.toLowerCase().includes(term) ||
      emp.email.toLowerCase().includes(term) ||
      String(emp.number).includes(term)
    );
  }
}
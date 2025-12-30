import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { form, Field } from '@angular/forms/signals';

// Define clear interfaces for type safety
interface CourseSelection {
  courseCode: string;
  courseName: string;
  credits: number;
}

interface StudentEnrollment {
  personalInfo: {
    firstName: string;
    lastName: string;
    dateOfBirth: Date;
  };
  contactInfo: {
    email: string;
    phoneNumber: string;
    mailingAddress: string;
  };
  academicInfo: {
    studentId: string;
    department: string;
    enrollmentYear: number;
    enrolledCourses: CourseSelection[];
  };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Field],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent  {
// Form model with nested structure
  enrollmentModel = signal<StudentEnrollment>({
    personalInfo: {
      firstName: '',
      lastName: '',
      dateOfBirth: new Date()
    },
    contactInfo: {
      email: '',
      phoneNumber: '',
      mailingAddress: ''
    },
    academicInfo: {
      studentId: '',
      department: '',
      enrollmentYear: new Date().getFullYear(),
      enrolledCourses: []
    }
  });
  
  // Create form from model
  enrollmentForm = form(this.enrollmentModel);
  
  // Computed value for real-time updates
  getFullName() {
    const personalInfo = this.enrollmentModel().personalInfo;
    return `${personalInfo.firstName} ${personalInfo.lastName}`.trim() || 'Not provided';
  }
  
  // Check form completion status
  isFormComplete() {
    const model = this.enrollmentModel();
    return model.personalInfo.firstName &&
           model.personalInfo.lastName &&
           model.contactInfo.email &&
           model.academicInfo.department;
  }
  
  // Load sample data
  loadSampleData() {
    this.enrollmentModel.set({
      personalInfo: {
        firstName: 'Alex',
        lastName: 'Johnson',
        dateOfBirth: new Date('2000-05-15')
      },
      contactInfo: {
        email: 'alex.johnson@university.edu',
        phoneNumber: '+1 (555) 123-4567',
        mailingAddress: '123 University Ave, Campus City, CC 12345'
      },
      academicInfo: {
        studentId: 'STU-2024-001',
        department: 'computer-science',
        enrollmentYear: 2024,
        enrolledCourses: []
      }
    });
  }
  
  // Submit enrollment
  submitEnrollment() {
    const enrollmentData = this.enrollmentModel();
    console.log('Submitting enrollment:', enrollmentData);
    
    // In a real application, you would send this to your backend
    alert(`Enrollment submitted for ${this.getFullName()}`);
    
    // Reset form after submission
    setTimeout(() => this.resetForm(), 1000);
  }
  
  // Reset form
  resetForm() {
    this.enrollmentModel.set({
      personalInfo: {
        firstName: '',
        lastName: '',
        dateOfBirth: new Date()
      },
      contactInfo: {
        email: '',
        phoneNumber: '',
        mailingAddress: ''
      },
      academicInfo: {
        studentId: '',
        department: '',
        enrollmentYear: new Date().getFullYear(),
        enrolledCourses: []
      }
    });
  }
}
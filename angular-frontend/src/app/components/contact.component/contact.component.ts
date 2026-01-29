import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  // Form Data Model
  formData = {
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
    newsletter: false
  };

  // Budget Options
  // budgetOptions = [
  //   { value: 'under-1000', label: 'Under $1,000' },
  //   { value: '1000-5000', label: '$1,000 - $5,000' },
  //   { value: '5000-10000', label: '$5,000 - $10,000' },
  //   { value: '10000-25000', label: '$10,000 - $25,000' },
  //   { value: '25000-plus', label: '$25,000+' },
  //   { value: 'not-sure', label: 'Not Sure Yet' }
  // ];

  // FAQ Data
  faqs = [
    {
      question: 'How long does a typical video editing project take?',
      answer: 'Most video editing projects take 1-2 weeks, depending on complexity. We provide a detailed timeline after our initial consultation.'
    },
    {
      question: 'What file formats do you accept and deliver?',
      answer: 'We accept all common formats (MP4, MOV, AVI, etc.) and deliver in the format you need, including 4K, HD, and social media optimized formats.'
    },
    {
      question: 'Do you offer revisions on completed work?',
      answer: 'Yes! We include 2 rounds of revisions in all our packages to ensure you\'re completely satisfied with the final product.'
    },
    {
      question: 'Can you work with existing brand guidelines?',
      answer: 'Absolutely. We excel at working within existing brand guidelines while bringing fresh creative perspectives to your projects.'
    },
    {
      question: 'What is your typical turnaround time for urgent projects?',
      answer: 'We offer expedited services with 24-72 hour turnaround for urgent projects. Contact us for rush rates and availability.'
    },
    {
      question: 'Do you provide source files upon project completion?',
      answer: 'Yes, we provide all source files and project files as part of our standard delivery package.'
    }
  ];

  activeFaq: number | null = null;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  toggleFaq(index: number) {
    this.activeFaq = this.activeFaq === index ? null : index;
  }

  onSubmit() {
    if (this.isSubmitting) return;
    
    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;
    
    // Simulate API call
    setTimeout(() => {
      // In a real application, you would send the data to your backend here
      console.log('Form submitted:', this.formData);
      
      // Simulate success
      this.submitSuccess = true;
      this.isSubmitting = false;
      
      // Reset form after successful submission (in a real app, you might want to keep the data)
      setTimeout(() => {
        this.formData = {
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          budget: '',
          message: '',
          newsletter: false
        };
        this.submitSuccess = false;
      }, 5000);
      
    }, 1500);
  }
}

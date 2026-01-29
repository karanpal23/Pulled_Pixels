

// header.component.ts
import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isMenuOpen = false;
  isScrolled = false;
  isMobile = false;
  
  // Navigation items
  navItems = [
    { path: '/', label: 'Home', fragment: null },
    { path: '/services', label: 'Services', fragment: 'services' },
    { path: '/portfolio', label: 'Portfolio', fragment: 'portfolio' },
    { path: '/contact', label: 'Contact', fragment: 'contact' }
  ];

  ngOnInit() {
    this.checkIfMobile();
  }

  @HostListener('window:resize')
  onResize() {
    this.checkIfMobile();
    // Close menu on resize if it's no longer mobile
    if (!this.isMobile && this.isMenuOpen) {
      this.closeMenu();
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  checkIfMobile() {
    this.isMobile = window.innerWidth <= 768;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  // Smooth scroll for fragment links
  scrollToFragment(fragment: string | null) {
    if (fragment) {
      const element = document.getElementById(fragment);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    this.closeMenu();
  }
}
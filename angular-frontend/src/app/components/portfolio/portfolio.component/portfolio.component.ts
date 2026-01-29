import { Component, inject, OnInit } from '@angular/core';
import { ContentService } from '../../../services/content.service';
import { Project } from '../../../models/project.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent implements OnInit {
  private contentService = inject(ContentService);
  
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  filters = ['all', 'video', 'photo', 'branding', 'billboard', 'animation'];
  activeFilter = 'all';
  
  ngOnInit() {
    this.contentService.loadProjects().subscribe(data => {
      this.projects = data;
      this.filteredProjects = data;
    });
  }
  
  setActiveFilter(filter: string) {
    this.activeFilter = filter;
    if (filter === 'all') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(p => p.category === filter);
    }
  }
  
  getProjectColor(category: string): string {
    const colors: { [key: string]: string } = {
      video: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      photo: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      branding: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      billboard: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      animation: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    };
    return colors[category] || 'var(--gradient-primary)';
  }
}

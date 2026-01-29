import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from '../../../services/content.service';
import { Project } from '../../../models/project.model';

@Component({
  selector: 'app-project-details.component',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.css',
})

export class ProjectDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private contentService = inject(ContentService);
  
  project: Project | undefined;
  
  ngOnInit() {
    this.route.params.subscribe(params => {
      const projectId = params['id'];
      this.contentService.getProjectById(projectId).subscribe(project => {
        this.project = project;
      });
    });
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
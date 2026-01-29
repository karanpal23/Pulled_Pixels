import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Project } from '../models/project.model';
import { Service } from '../models/service.model';

export interface AppContent {
  services: Service[];
  projects: Project[];
  testimonials: any[];
  team: any[];
}

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private http = inject(HttpClient);
  private contentBasePath = '/content'; // Change to your server path
  private localBasePath = 'assets/data'; // For local development

  // Toggle between local and server content
  private useLocalContent = false;

  constructor() {}

  private getBasePath(): string {
    return this.useLocalContent ? this.localBasePath : this.contentBasePath;
  }

  // Load all content
  loadAllContent(): Observable<AppContent> {
    return this.http.get<AppContent>(`${this.getBasePath()}/content.json`);
  }

  // Load specific content files
  loadServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.getBasePath()}/services.json`)
      .pipe(
        catchError(() => {
          console.error('Failed to load services, using fallback');
          return this.getFallbackServices();
        })
      );
  }

  loadProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.getBasePath()}/projects.json`)
      .pipe(
        catchError(() => {
          console.error('Failed to load projects, using fallback');
          return this.getFallbackProjects();
        })
      );
  }

  loadFeaturedProjects(): Observable<Project[]> {
    return this.loadProjects().pipe(
      map(projects => projects.filter(p => p.featured))
    );
  }

  getProjectById(id: string): Observable<Project | undefined> {
    return this.loadProjects().pipe(
      map(projects => projects.find(p => p.id === id))
    );
  }

  // Fallback data (in case JSON files fail to load)
  private getFallbackServices(): Observable<Service[]> {
    return of([
      {
        id: 'video-editing',
        title: 'Professional Video Editing',
        description: 'Transform raw footage into cinematic masterpieces',
        icon: '🎬',
        features: ['4K/8K Editing', 'Color Grading', 'Sound Design', 'Motion Graphics']
      }
    ]);
  }

  private getFallbackProjects(): Observable<Project[]> {
    return of([
      {
        id: 'project-1',
        title: 'Brand Campaign 2024',
        category: 'branding',
        description: 'Complete brand identity for tech startup',
        client: 'TechVision Inc.',
        year: 2024,
        thumbnail: 'assets/images/projects/project1-thumb.jpg',
        services: ['Branding', 'Video Production'],
        featured: true
      }
    ]);
  }

  // Method to update content source
  setContentSource(useLocal: boolean): void {
    this.useLocalContent = useLocal;
  }
}
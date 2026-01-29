import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ContentService } from '../../services/content.service';
import { Service } from '../../models/service.model';
import { Project } from '../../models/project.model';
import { ServicesComponent } from '../../components/services/services.component/services.component';
import { HeroComponent } from '../../components/hero.component/hero.component';
import { PortfolioComponent } from '../../components/portfolio/portfolio.component/portfolio.component';
import { ContactComponent } from '../../components/contact.component/contact.component';

@Component({
  selector: 'app-home.component',
  standalone: true,
  imports: [
    CommonModule,ServicesComponent,HeroComponent,PortfolioComponent,ContactComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  private contentService = inject(ContentService);
  
  services: Service[] = [];
  featuredProjects: Project[] = [];
  
  ngOnInit() {
    this.contentService.loadServices().subscribe(data => {
      this.services = data;
    });
    
    this.contentService.loadFeaturedProjects().subscribe(data => {
      this.featuredProjects = data;
    });
  }
}
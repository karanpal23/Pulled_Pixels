import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ContentService } from '../../../services/content.service';
import { Service } from '../../../models/service.model';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})

export class ServicesComponent implements OnInit {
  private contentService = inject(ContentService);
  services: Service[] = [];
  
  ngOnInit() {
    this.contentService.loadServices().subscribe(data => {
      this.services = data;
    });
  }
}

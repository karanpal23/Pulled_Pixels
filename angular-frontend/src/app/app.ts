// import { Component, inject, OnInit, signal } from '@angular/core';
// import { RouterLink, RouterOutlet } from '@angular/router';
// import { Service } from './models/service.model';
// import { Project } from './models/project.model';
// import { ContentService } from './services/content.service';
// import { CommonModule } from '@angular/common';
// import { HeroComponent } from './components/hero.component/hero.component';
// import { ServiceCardComponent } from './components/service-card.component/service-card.component';
// import { ProjectCardComponent } from './components/project-card.component/project-card.component';

// @Component({
//   selector: 'app-root',
//   imports: [CommonModule, RouterOutlet, RouterLink, HeroComponent, ServiceCardComponent, ProjectCardComponent],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App implements OnInit {
//   private contentService = inject(ContentService);
  
//   services: Service[] = [];
//   featuredProjects: Project[] = [];

//   ngOnInit() {
//     this.contentService.loadServices().subscribe(services => {
//       this.services = services;
//     });

//     this.contentService.loadFeaturedProjects().subscribe(projects => {
//       this.featuredProjects = projects;
//     });
//   }
// }

import { AfterViewInit, Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { HeaderComponent } from './components/header.component/header.component';
import { FooterComponent } from './components/footer.component/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent,FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, AfterViewInit {
  @ViewChild('shapeCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  
  private ctx!: CanvasRenderingContext2D;
  private shapeArray: Shape[] = [];
  private mouse = { x: 0, y: 0, radius: 180 };

  ngOnInit() {}

  ngAfterViewInit() {
    this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.setup();
    this.animate();
  }

  @HostListener('window:resize')
  setup() {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    this.shapeArray = [];
    const numberOfShapes = (canvas.width * canvas.height) / 15000;
    for (let i = 0; i < numberOfShapes; i++) {
      this.shapeArray.push(new Shape(canvas.width, canvas.height));
    }
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.mouse.x = event.clientX;
    this.mouse.y = event.clientY;
  }

  private animate() {
    this.ctx.fillStyle = 'rgba(5, 5, 5, 0.3)';
    this.ctx.fillRect(0, 0, this.canvasRef.nativeElement.width, this.canvasRef.nativeElement.height);

    this.shapeArray.forEach(shape => {
      shape.update(this.mouse, this.canvasRef.nativeElement.width, this.canvasRef.nativeElement.height);
      shape.draw(this.ctx);
    });

    requestAnimationFrame(() => this.animate());
  }
}

class Shape {
  x!: number; y!: number; size!: number; type!: number;
  speedX!: number; speedY!: number; rotation!: number;
  rotationSpeed!: number; color!: string;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.init(canvasWidth, canvasHeight);
  }

  init(w: number, h: number) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.size = Math.random() * 30 + 10;
    this.type = Math.floor(Math.random() * 4);
    this.speedX = (Math.random() * 0.4) - 0.2;
    this.speedY = (Math.random() * 0.4) - 0.2;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = (Math.random() * 0.5) - 0.25;
    this.color = this.getRandomColor();
  }

  getRandomColor() {
    const colors = ['rgba(255, 45, 85, 0.4)', 'rgba(0, 122, 255, 0.4)', 'rgba(255, 255, 255, 0.2)', 'rgba(175, 82, 222, 0.4)'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation * Math.PI / 180);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (this.type === 0) ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
    else if (this.type === 1) { ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2); ctx.stroke(); }
    else if (this.type === 2) {
      ctx.moveTo(0, -this.size / 2); ctx.lineTo(-this.size / 2, this.size / 2);
      ctx.lineTo(this.size / 2, this.size / 2); ctx.closePath(); ctx.stroke();
    }
    else ctx.strokeRect(-this.size, -this.size / 4, this.size * 2, this.size / 2);
    ctx.restore();
  }

  update(mouse: any, w: number, h: number) {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < mouse.radius) {
      let force = (mouse.radius - distance) / mouse.radius;
      this.x -= (dx / distance) * force * 15;
      this.y -= (dy / distance) * force * 15;
    }
    if (this.x < 0 || this.x > w) this.speedX *= -1;
    if (this.y < 0 || this.y > h) this.speedY *= -1;
  }
}
import { Component, OnInit, OnDestroy, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

// Define the interface for the statistics data
interface Stat {
  icon: string;
  value: number;
  suffix: string;
  label: string;
}

// Define the interface for the timeline data
interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon?: string;
}

// Define the interface for the core values data
interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="about-page-wrapper position-relative overflow-hidden">

    <div class="floating-shape shape1"></div>
    <div class="floating-shape shape2"></div>
    <div class="floating-shape shape3"></div>

    <section class="hero-section py-5 text-center">
      <h2 class="display-6 mb-2 text-gray-700 fw-medium">
        <i class="bi bi-lightbulb-fill text-primary me-2"></i> Our Story & Commitment
      </h2>
      <h1 class="text-primary mb-3 display-3 fw-bolder">NovaTech Solutions</h1>
      <p class="text-secondary mx-auto fs-5" style="max-width:700px;">
        **Transforming businesses globally** through innovative software and cloud solutions since **2015**. We build the technology that powers the future.
      </p>
      <a routerLink="/contact" class="btn btn-primary btn-lg rounded-pill cta-btn mt-4 shadow-lg">
        Get Started Today <i class="bi bi-arrow-right ms-2"></i>
      </a>
    </section>
    
    <div class="container py-5">

      <div class="row justify-content-center mb-5">
        <div class="col-lg-10">
          <div class="p-5 border-start border-3 border-primary mission-vision-card">
            <h3 class="fw-bold mb-4 text-dark-blue">
              <i class="bi bi-bullseye me-2"></i> Our Mission & Vision
            </h3>
            <div class="row">
              <div class="col-md-6 mb-4 mb-md-0">
                <div class="mission-block p-4 border rounded-3 h-100">
                  <p class="fw-bold text-primary mb-1 fs-5">Mission:</p>
                  <p class="text-gray-600">
                    To deliver innovative, scalable, and reliable software solutions that enable our clients to achieve unprecedented levels of productivity and competitive advantage.
                  </p>
                </div>
              </div>
              <div class="col-md-6">
                <div class="vision-block p-4 border rounded-3 h-100">
                  <p class="fw-bold text-primary mb-1 fs-5">Vision:</p>
                  <p class="text-gray-600">
                    To be recognized as the premier global technology partner, driving digital transformation and sustainable value for all stakeholders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr class="my-5 divider-line">

      <section class="core-values-section my-5">
        <div class="row text-center mb-5">
          <div class="col-12">
            <h2 class="text-dark-blue fw-bolder mb-2 display-5">The Pillars of NovaTech</h2>
            <p class="text-gray-600 fs-5">Our commitment to these values defines how we work and interact.</p>
          </div>
        </div>

        <div class="row justify-content-center">
          <div *ngFor="let value of coreValues" class="col-lg-3 col-md-6 mb-4">
            <div class="core-value-card p-4 text-center h-100 rounded-4">
              <div class="icon-circle mb-3 mx-auto">
                <i class="bi display-5" [ngClass]="value.icon"></i>
              </div>
              <h5 class="mt-2 fw-bold text-dark-blue">{{value.title}}</h5>
              <p class="text-gray-600 small">{{value.description}}</p>
            </div>
          </div>
        </div>
      </section>

      <hr class="my-5 divider-line">

      <section class="timeline-section my-5">
        <div class="row text-center mb-5">
          <div class="col-12">
            <h2 class="text-dark-blue fw-bolder mb-2 display-5">Our Journey of Innovation</h2>
            <p class="text-gray-600 fs-5">From a small startup in 2015 to a global technology partner.</p>
          </div>
        </div>

        <div class="timeline-container">
          <div class="timeline-line"></div> 
          
          <div *ngFor="let item of timeline; let i = index"
                class="timeline-item"
                [ngClass]="i % 2 === 0 ? 'left' : 'right'">
            <div class="timeline-icon">
              <i class="bi" [ngClass]="item.icon"></i>
            </div>
            <div class="timeline-content rounded-4 shadow-sm">
              <div class="timeline-year"><i class="bi bi-dot me-1 fs-5 align-middle"></i>{{item.year}}</div>
              <h4 class="fw-bold mb-1 text-dark-blue">{{item.title}}</h4>
              <p class="text-gray-600 small">{{item.description}}</p>
            </div>
          </div>
        </div>
      </section>

      <hr class="my-5 divider-line">

      <section class="stats-section my-5">
        <div class="row text-center mb-5">
          <div class="col-12">
            <h2 class="text-dark-blue fw-bolder mb-2 display-5">Impact and Growth</h2>
            <p class="text-gray-600 fs-5">Key metrics that reflect our commitment to excellence.</p>
          </div>
        </div>
        <div #statsBlock class="row text-center pt-3 pb-5 stats-grid">
          <div *ngFor="let stat of stats" class="col-md-3 mb-4 stat-card">
            <div class="p-4 border rounded-4 h-100 stat-box">
              <i [class]="stat.icon + ' display-4 text-primary mb-3'"></i>
              <h3 class="mt-2 text-dark-blue fw-bolder" #statNumber>0</h3>
              <p class="text-gray-600 fw-medium">{{stat.label}}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="cta-section my-5 py-5 text-center bg-light-blue rounded-5 shadow-lg">
        <div class="col-12">
          <h2 class="text-dark-blue mb-3 fw-bold display-5">Ready to Build the Future with Us?</h2>
          <p class="text-gray-700 mb-4 fs-5">Explore our case studies to see how we transform businesses like yours.</p>
          <a routerLink="/contact" class="btn btn-dark-blue btn-lg rounded-pill cta-btn shadow-lg">
            View Our Case Studies <i class="bi bi-arrow-right ms-2"></i>
          </a>
        </div>
      </section>

    </div>
  </div>
  `,
  styles: [`
    /* ===== CSS Variables (Theme) ===== */
    :root {
      --primary-color: #0ea5e9; /* Sky Blue 500 */
      --dark-blue-color: #1e3a8a; /* Blue 800 */
      --light-blue-bg: #f0f9ff; /* Sky Blue 50 */
      --gray-600: #475569; /* Slate 600 */
      --gray-700: #334155; /* Slate 700 */
      --border-color: #e2e8f0; /* Slate 200 */
      --transition-speed: 0.3s;
      --core-value-shadow: 0 4px 10px rgba(14, 165, 233, 0.05) inset; /* Subtle inner shadow */
    }
    .text-primary { color: var(--primary-color) !important; }
    .text-dark-blue { color: var(--dark-blue-color) !important; }
    .text-gray-600 { color: var(--gray-600) !important; }
    .bg-light-blue { background-color: var(--light-blue-bg) !important; }

    /* ===== Global Typography & Body ===== */
    :host {
      font-family: 'Inter', sans-serif;
      color: #2c3e50; 
      line-height: 1.6;
    }
    
    .divider-line {
      border: 0;
      height: 1px;
      background-image: linear-gradient(to right, rgba(0, 0, 0, 0), var(--primary-color), rgba(0, 0, 0, 0));
    }

    /* About Page Wrapper & Floating Shapes */
    .about-page-wrapper { position: relative; overflow-x: hidden; z-index:1; background-color: #fff; }
    .floating-shape { 
      position: absolute; border-radius: 50%; opacity:0.1; z-index:0; 
      animation: float 15s ease-in-out infinite alternate; filter: blur(30px);
    }
    .shape1 { width:150px; height:150px; background: var(--primary-color); top:5%; left:-5%; animation-delay:0s; }
    .shape2 { width:220px; height:220px; background: var(--dark-blue-color); top:40%; right:-10%; animation-delay:5s; }
    .shape3 { width:110px; height:110px; background: var(--primary-color); bottom:10%; left:15%; animation-delay:2.5s; }

    @keyframes float { 
      0%,100% { transform:translate(0, 0) rotate(0deg); } 
      50% { transform:translate(20px, -30px) rotate(15deg); } 
    }

    /* Hero Section */
    .hero-section {
      position: relative;
      padding-top: 8rem !important;
      padding-bottom: 8rem !important;
      z-index: 1;
    }
    .hero-section h1.text-primary { 
      font-size: 4rem; 
      background: linear-gradient(90deg, var(--dark-blue-color), var(--primary-color)); 
      -webkit-background-clip:text; 
      -webkit-text-fill-color:transparent;
    }
    .hero-section p.fs-5 { color: var(--gray-700); }

    /* Mission & Vision Card */
    .mission-vision-card { 
      background-color: var(--light-blue-bg); 
      border-radius: 1rem; 
      box-shadow: 0 10px 30px rgba(14, 165, 233, 0.1); 
      transition: all var(--transition-speed) ease;
      border-left: 5px solid var(--primary-color) !important;
    }
    .mission-vision-card:hover {
      box-shadow: 0 15px 40px rgba(14, 165, 233, 0.2);
    }
    .mission-block, .vision-block {
      background: #fff;
      border-color: var(--border-color) !important;
      transition: transform var(--transition-speed) ease, box-shadow var(--transition-speed) ease;
    }
    .mission-block:hover, .vision-block:hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    }
    
    /* Core Values Section */
    .icon-circle {
      width: 80px;
      height: 80px;
      line-height: 80px;
      border-radius: 50%;
      background-color: #e0f7fa; 
      display: flex;
      justify-content: center;
      align-items: center;
      transition: background-color var(--transition-speed) ease;
    }
    .core-value-card:hover .icon-circle {
      background-color: var(--primary-color);
    }
    .core-value-card:hover i {
      color: #fff !important;
      transform: rotateY(360deg) scale(1.1);
    }
    .core-value-card i {
      color: var(--primary-color);
      transition: all var(--transition-speed) ease;
    }
    .core-value-card {
        transition: all var(--transition-speed) ease;
        border: 1px solid var(--border-color);
        box-shadow: var(--core-value-shadow); 
    }
    .core-value-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 15px 35px rgba(0,0,0,0.15) !important;
        border-color: var(--primary-color); 
    }

    /* Timeline */
    .timeline-container { position: relative; max-width:1000px; margin:0 auto; padding-top: 20px; }
    .timeline-line { content:''; position:absolute; width:3px; background-color: var(--primary-color); top:0; bottom:0; left:50%; margin-left:-1.5px; z-index:0; }
    .timeline-item { padding:10px 40px; position:relative; width:50%; z-index:1; }
    .timeline-item.left { left:0; } .timeline-item.right { left:50%; }
    
    /* Timeline Dots (Icons) */
    .timeline-icon { 
      position:absolute; width:45px; height:45px; background:var(--dark-blue-color); border:4px solid #fff; 
      top:15px; border-radius:50%; z-index:2; color: #fff; font-size:1.2rem; display:flex; 
      justify-content:center; align-items:center; box-shadow:0 0 0 4px var(--primary-color);
    }
    .timeline-item.right .timeline-icon { left:-22px; } 
    .timeline-item.left .timeline-icon { right:-22px; }
    
    /* Timeline Content */
    .timeline-content { 
      padding:25px; 
      background: var(--light-blue-bg); 
      border-radius:10px; 
      border-left: 5px solid var(--primary-color);
      transition:all var(--transition-speed) ease;
    }
    .timeline-content:hover { 
      transform: scale(1.03); 
      box-shadow: 0 8px 25px rgba(0,0,0,0.1); 
    }
    .timeline-year { 
      font-weight: bold; 
      color: var(--primary-color); 
      font-size: 0.9rem; 
      margin-bottom: 5px; 
      letter-spacing: 1px;
    }

    @media screen and (max-width:768px){ 
      .timeline-line{ left:28px; } 
      .timeline-item{ width:100%; padding-left:70px; padding-right:25px; } 
      .timeline-item.right{ left:0%; } 
      .timeline-item.right .timeline-icon, .timeline-item.left .timeline-icon{ left:8px; right:auto; }
      .timeline-content { border-left: 5px solid var(--primary-color); border-right: none; }
    }

    /* Stats Section */
    .stats-grid {
      background: #fcfcfc;
      border-radius: 1rem;
      padding: 2rem;
    }
    .stat-box {
      background: #fff;
      transition: all var(--transition-speed) ease;
      border-color: var(--border-color) !important;
    }
    .stat-box:hover {
      box-shadow: 0 10px 20px rgba(0,0,0,0.05);
      transform: translateY(-5px);
      border-color: var(--primary-color) !important;
    }
    .stat-box i { font-size:3.5rem; color: var(--primary-color); }
    .stat-box h3 { font-size:2.5rem; margin-top:0.5rem; font-weight:900; }
    .stat-box p { color:var(--gray-600); font-size:1rem; }

    /* CTA */
    .cta-section { 
      transition: all var(--transition-speed) ease;
    }
    .cta-btn { 
      background-color: var(--dark-blue-color); 
      border-color: var(--dark-blue-color); 
      font-weight:600; 
      padding:12px 30px; 
      transition:all 0.3s ease; 
      color: #fff;
    }
    .cta-btn:hover { 
      background-color: var(--primary-color); 
      border-color: var(--primary-color); 
      transform: translateY(-3px);
    }

    /* Responsive Adjustments */
    @media (max-width:992px){ 
      .hero-section h1.text-primary{ font-size:3rem; } 
    }
    @media (max-width:576px){ 
      .hero-section h1.text-primary{ font-size:2.5rem; } 
      .stat-box h3{ font-size:2rem; } 
      .core-value-card i{ font-size:2rem; } 
      .icon-circle { width:60px; height:60px; line-height:60px; }
    }
  `]
})
export class About implements OnInit, OnDestroy {

  @ViewChild('statsBlock', { static: true }) statsBlock!: ElementRef;
  @ViewChildren('statNumber') statNumbers!: QueryList<ElementRef>;

  animationTriggered = false;
  observer!: IntersectionObserver;

  // Data for the Stats section
  stats: Stat[] = [
    { value: 10, suffix: '+', label: 'Years of Experience', icon: 'bi bi-calendar-check-fill' }, 
    { value: 500, suffix: '+', label: 'Successful Projects', icon: 'bi bi-rocket-takeoff-fill' }, 
    { value: 95, suffix: '%', label: 'Client Retention Rate', icon: 'bi bi-heart-fill' }, 
    { value: 15000, suffix: '', label: 'Lines of Code Deployed (Millions)', icon: 'bi bi-code-slash' } 
  ];

  // Data for the Timeline section
  timeline: TimelineItem[] = [
    { year:'2015', title:'The Founding', description:'NovaTech Solutions is incorporated, focusing on modern cloud architecture.', icon: 'bi-gem' },
    { year:'2018', title:'Flagship Platform Launch', description:'Aurora Cloud Platform launched, establishing us as industry innovators.', icon: 'bi-cloud-fill' },
    { year:'2021', title:'Global Expansion', description:'International growth accelerates with the opening of our first European office.', icon: 'bi-globe-americas' },
    { year:'Today', title:'Driving Digital Transformation', description:'Committed to continuous learning, excellence, and shaping the future of tech globally.', icon: 'bi-stars' }
  ];

  // Data for the Core Values section
  coreValues: CoreValue[] = [
    { icon:'bi-lightbulb-fill', title:'Innovation', description:'Always seeking new and better ways to solve complex problems.' },
    { icon:'bi-check2-circle', title:'Integrity', description:'Maintaining the highest ethical standards in all client and partner interactions.' },
    { icon:'bi-award-fill', title:'Excellence', description:'Committing to the highest quality in every product and service we deliver.' },
    { icon:'bi-people-fill', title:'Collaboration', description:'Working together as a unified team and in deep partnership with our clients.' }
  ];

  constructor(private el: ElementRef) {}

  // Lifecycle Hooks
  ngOnInit(): void { this.initIntersectionObserver(); }
  ngOnDestroy(): void { if(this.observer){ this.observer.disconnect(); } }

  // Intersection Observer for the Stats animation
  private initIntersectionObserver(): void {
    const options = { root:null, rootMargin:'0px', threshold:0.5 };
    if (this.statsBlock) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if(entry.isIntersecting && !this.animationTriggered){
            this.animationTriggered = true;
            this.startCountingAnimation();
            this.observer.unobserve(entry.target);
          }
        });
      }, options);
      this.observer.observe(this.statsBlock.nativeElement);
    }
  }

  // Starts the number counting animation
  private startCountingAnimation(): void {
    if (this.statNumbers) {
      this.statNumbers.forEach((elRef, index) => {
        if (this.stats[index]) {
          this.countTo(this.stats[index].value, elRef.nativeElement, this.stats[index].suffix);
        }
      });
    }
  }

  // The recursive function for the counting animation
  private countTo(target:number, element:HTMLElement, suffix:string=''): void {
    const duration = 2000;
    const start = performance.now();

    const updateCount = (timestamp:number) => {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed/duration,1);
      const current = target*progress;
      element.innerText = Math.floor(current).toLocaleString() + suffix;
      
      if(progress < 1) requestAnimationFrame(updateCount);
      else element.innerText = target.toLocaleString() + suffix;
    };
    requestAnimationFrame(updateCount);
  }
}
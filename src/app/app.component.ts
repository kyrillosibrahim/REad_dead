import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit {
  @ViewChild('box') box!: ElementRef;
  @ViewChild('cont') cont!: ElementRef;
  @ViewChild('deling') deling!: ElementRef;
  @ViewChild('reddead') reddead!: ElementRef;


  ngAfterViewInit(): void {


    gsap.registerPlugin(ScrollTrigger);
    const isMobile = window.innerWidth <= 768;
    const scaleStart = isMobile ? 1.2 : 1.5;
    const endDistance = isMobile ? "800vh" : "1500vh";
    const zDepth = isMobile ? -150 : -300;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: this.cont.nativeElement,
        start: "top top",
        end: endDistance,
        scrub: 1.5,
        pin: true,
        onUpdate: (self) => {
          if (self.progress > 0.9) {
            this.reddead.nativeElement.classList.add('colored');
          } else {
            this.reddead.nativeElement.classList.remove('colored');
          }
        }
      }
    });

    tl.to(this.deling.nativeElement, {
      opacity: 0,
      force3D: true,
    }, 0)

    .fromTo(this.box.nativeElement,
      {
        scale: scaleStart,
        opacity: 1
      },
      {
        scale: 1,
        opacity: .9,
        z: zDepth,
        force3D: !isMobile,
        duration: 2
      },0)

    .fromTo(this.reddead.nativeElement,
      {
        scale: scaleStart,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        z: zDepth,
        force3D: !isMobile,
        duration: 2
      },1);


  }
}

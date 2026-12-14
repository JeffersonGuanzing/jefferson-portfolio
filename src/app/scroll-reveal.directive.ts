import { Directive, ElementRef, OnInit, Renderer2 } from '@angular/core';

@Directive({
    selector: '[appScrollReveal]',
    standalone: true
})
export class ScrollRevealDirective implements OnInit {
    constructor(private el: ElementRef, private renderer: Renderer2) { }

    ngOnInit() {
        // Prerendering and non-DOM environments must not bake in `opacity: 0`.
        if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
            return;
        }

        this.renderer.setStyle(this.el.nativeElement, 'opacity', '0');
        this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(30px)');
        this.renderer.setStyle(this.el.nativeElement, 'transition', 'all 0.8s cubic-bezier(0.2, 1, 0.3, 1)');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.renderer.setStyle(this.el.nativeElement, 'opacity', '1');
                    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(0)');
                    observer.unobserve(this.el.nativeElement);
                }
            });
        }, { threshold: 0.1 });

        observer.observe(this.el.nativeElement);
    }
}

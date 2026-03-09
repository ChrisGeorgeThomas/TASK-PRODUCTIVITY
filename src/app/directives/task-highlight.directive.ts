import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appTaskHighlight]',
  standalone: true
})
export class TaskHighlightDirective implements OnInit {
  @Input() appTaskHighlight: 'completed' | 'high-priority' | 'overdue' | null = null;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    switch (this.appTaskHighlight) {
      case 'completed':
        this.el.nativeElement.style.opacity = '0.7';
        this.el.nativeElement.style.textDecoration = 'line-through';
        break;
      case 'high-priority':
        this.el.nativeElement.style.color = '#d32f2f';
        this.el.nativeElement.style.fontWeight = 'bold';
        break;
      case 'overdue':
        this.el.nativeElement.style.color = '#d32f2f';
        break;
    }
  }
}

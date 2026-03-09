import { Directive, ElementRef, Input, OnInit } from '@angular/core';
import { Task } from '../models/task.model';

@Directive({
  selector: '[appHighlightPriority]',
  standalone: true
})
export class HighlightPriorityDirective implements OnInit {
  @Input() appHighlightPriority: Task | null = null;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    if (this.appHighlightPriority && this.appHighlightPriority.priority === 'High') {
      this.el.nativeElement.style.backgroundColor = '#fff3e0';
      this.el.nativeElement.style.borderLeft = '4px solid #ff9800';
      this.el.nativeElement.style.paddingLeft = '12px';
      this.el.nativeElement.style.fontWeight = 'bold';
    }
  }
}

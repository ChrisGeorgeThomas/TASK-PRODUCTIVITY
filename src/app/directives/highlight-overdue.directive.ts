import { Directive, ElementRef, Input, OnInit } from '@angular/core';
import { Task } from '../models/task.model';

@Directive({
  selector: '[appHighlightOverdue]',
  standalone: true
})
export class HighlightOverdueDirective implements OnInit {
  @Input() appHighlightOverdue: Task | null = null;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    if (this.appHighlightOverdue) {
      const dueDate = new Date(this.appHighlightOverdue.dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      dueDate.setHours(0, 0, 0, 0);

      if (dueDate < today && this.appHighlightOverdue.status !== 'Completed') {
        this.el.nativeElement.style.backgroundColor = '#ffebee';
        this.el.nativeElement.style.borderLeft = '4px solid #f44336';
        this.el.nativeElement.style.paddingLeft = '12px';
      }
    }
  }
}

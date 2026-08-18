import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-post-details',
  standalone: true,
  imports: [],
  templateUrl: './post-details.html',
  styleUrl: './post-details.css'
})
export class PostDetailsComponent {

  @Input() post: any;

  @Output() close = new EventEmitter<void>();

  closeDetails() {
    this.close.emit();
  }
}
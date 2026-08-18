import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css'
})
export class PostListComponent {

  @Input() posts: any[] = [];

  @Output() viewPost = new EventEmitter<any>();
  @Output() deletePost = new EventEmitter<number>();

  viewDetails(post: any) {
    this.viewPost.emit(post);
  }

  delete(postId: number) {
    this.deletePost.emit(postId);
  }
}
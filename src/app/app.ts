import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogService } from './blog';
import { PostListComponent } from './post-list/post-list';
import { PostDetailsComponent } from './post-details/post-details';
import { PostFormComponent } from './post-form/post-form';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    PostListComponent,
    PostDetailsComponent,
    PostFormComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {

  posts: any[] = [];
  selectedPost: any = null;
  loading = false;

  constructor(private blogService: BlogService) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.loading = true;

    this.blogService.getPosts().subscribe(data => {
      this.posts = data;
      this.loading = false;
    });
  }deletePost(id: number) {
  this.posts = this.posts.filter(post => post.id !== id);
}

viewPost(post: any) {
  this.selectedPost = post;
}

closeDetails() {
  this.selectedPost = null;
}

addPost(post: any) {
  this.posts.unshift(post);
}
}


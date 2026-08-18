import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './post-form.html',
  styleUrl: './post-form.css'
})
export class PostFormComponent {

  @Output() postAdded = new EventEmitter<any>();

  postForm = new FormGroup({
    title: new FormControl('', [
      Validators.required,
      Validators.minLength(5)
    ]),
    body: new FormControl('', [
      Validators.required,
      Validators.minLength(20)
    ])
  });

  addPost() {
  console.log('ADD BUTTON CLICKED');
  console.log('FORM VALID:', this.postForm.valid);
  console.log('FORM VALUE:', this.postForm.value);

  if (this.postForm.valid) {

    const newPost = {
      id: Date.now(),
      title: this.postForm.value.title!,
      body: this.postForm.value.body!
    };

    console.log('NEW POST:', newPost);

    this.postAdded.emit(newPost);

    this.postForm.reset();
  }
}
  }

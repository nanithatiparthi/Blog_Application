import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BlogService, Blog } from './services/blog.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  blogs: Blog[] = [];
  title: string = '';
  content: string = '';
  editId: number | null = null;

  constructor(private blogService: BlogService) {}

  ngOnInit() {
    this.loadBlogs();
  }

  loadBlogs() {
    this.blogService.getBlogs().subscribe(data => {
      this.blogs = data;
    });
  }

  saveBlog() {
    const blogData: Blog = {
      title: this.title,
      content: this.content
    };

    if (this.editId === null) {
      // CREATE
      this.blogService.addBlog(blogData).subscribe(() => {
        this.loadBlogs();
        this.clearForm();
      });
    } else {
      // UPDATE
      this.blogService.updateBlog(this.editId, blogData).subscribe(() => {
        this.loadBlogs();
        this.clearForm();
      });
    }
  }

  editBlog(blog: Blog) {
    this.editId = blog.id!;
    this.title = blog.title;
    this.content = blog.content;
  }

  deleteBlog(id: number) {
    this.blogService.deleteBlog(id).subscribe(() => {
      this.loadBlogs();
    });
  }

  clearForm() {
    this.title = '';
    this.content = '';
    this.editId = null;
  }
}

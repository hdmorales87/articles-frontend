import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Article } from '../../models/article';

@Component({
  standalone: true,
  selector: 'app-article-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './article-list.html',
  styleUrls: ['./article-list.css'],
})
export class ArticleListComponent {
  @Input() articles: Article[] | null = [];
  @Output() create = new EventEmitter<Article>();
  @Output() update = new EventEmitter<{article: Article, id: number}>();
  @Output() delete = new EventEmitter<number>();

  newArticle: Article = {
    id: 0,
    name: '',
    description: ''
  };

  editing: boolean = false;
  editingId: number = 0;

  createArticle() {
    if (this.editing) {
      this.update.emit({ article: { ...this.newArticle }, id: this.editingId });
      this.cancelEdit();
    } else {
      this.create.emit({ ...this.newArticle });
      this.newArticle = { id: 0, name: '', description: '' };
    }
  }

  editArticle(article: Article, id: number) {
    this.editing = true;
    this.editingId = id;
    this.newArticle = { ...article };
  }

  cancelEdit() {
    this.editing = false;
    this.editingId = 0;
    this.newArticle = { id: 0, name: '', description: '' };
  }

  deleteArticle(id: number) {
    if (confirm('Are you sure you want to delete this article?')) {
      this.delete.emit(id);
    }
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleFacade } from '../../facade/article.facade';
import { ArticleListComponent } from '../../components/article-list/article-list';


@Component({
  selector: 'app-article-container',
  standalone: true,
  imports: [CommonModule, ArticleListComponent],
  template: `
    <app-article-list
      [articles]="articles$ | async"
      (create)="create($event)"
      (update)="update($event)"
      (delete)="delete($event)">
    </app-article-list>
  `
})
export class ArticleContainer {

  get articles$() {
    return this.facade.articles$;
  }

  constructor(private facade: ArticleFacade) {
    this.load();
  }

  load() {
    this.facade.load();
  }

  create(article: any) {
    console.log('Container receives:', article); // debug
    this.facade.create(article);
  }

  update(event: {article: any, id: number}) {
    console.log('Container receives update:', event); // debug
    this.facade.update(event.article, event.id);
  }

  delete(id: number) {
    console.log('Container receives delete:', id); // debug
    this.facade.delete(id);
  }
}

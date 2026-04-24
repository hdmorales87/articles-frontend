import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { ArticleService } from "../services/article.service";
import { Article } from "../models/article";

@Injectable({ providedIn: 'root' })
export class ArticleFacade {

  articles$ = new BehaviorSubject<Article[]>([]);

  constructor(private service: ArticleService) {}

  load() {
    this.service.list().subscribe(data => this.articles$.next(data));
  }

  create(article: Article) {
    this.service.create(article).subscribe(() => this.load());
  }

  update(article: Article, id: number) {
    this.service.update(article, id).subscribe(() => this.load());
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.load());
  }
}

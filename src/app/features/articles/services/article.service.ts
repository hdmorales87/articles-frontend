import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Article } from "../models/article";
import { ConfigService } from "../../../core/config.service";

@Injectable({ providedIn: 'root' })
export class ArticleService {

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {}

  list() {
    const apiUrl = `${this.configService.getApiUrl()}${this.configService.getArticlesEndpoint()}`;
    return this.http.get<Article[]>(apiUrl);
  }

  create(article: Article) {
    const apiUrl = `${this.configService.getApiUrl()}${this.configService.getArticlesEndpoint()}`;
    return this.http.post<Article>(apiUrl, article);
  }

  update(article: Article, id: number) {
    const apiUrl = `${this.configService.getApiUrl()}${this.configService.getArticlesEndpoint()}/${id}`;
    return this.http.put<Article>(apiUrl, article);
  }

  delete(id: number) {
    const apiUrl = `${this.configService.getApiUrl()}${this.configService.getArticlesEndpoint()}/${id}`;
    return this.http.delete(apiUrl);
  }
}

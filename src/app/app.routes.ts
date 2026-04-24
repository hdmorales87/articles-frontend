import { Routes } from '@angular/router';
import { ArticleContainer } from './features/articles/pages/article-container/article-container';



export const routes: Routes = [
  {
    path: 'articles',
    component: ArticleContainer
  },
  {
    path: '',
    redirectTo: 'articles',
    pathMatch: 'full'
  }
];

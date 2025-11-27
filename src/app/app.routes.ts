import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { RepositoryListComponent } from './repository-list/repository-list.component';
import { RepositoryTableComponent } from './repository-table/repository-table.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'repositories', component: RepositoryListComponent },
    { path: 'repository/:id', component: RepositoryTableComponent }
];

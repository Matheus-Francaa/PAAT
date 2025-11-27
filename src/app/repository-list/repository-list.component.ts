import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Repository {
    id: number;
    name: string;
    description: string;
    analysisDate: string;
    paCount: number;
}

@Component({
    selector: 'app-repository-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './repository-list.component.html',
    styleUrls: ['./repository-list.component.css']
})
export class RepositoryListComponent implements OnInit {
    repositories: Repository[] = [];
    filteredRepositories: Repository[] = [];
    searchTerm: string = '';

    constructor(private router: Router) { }

    ngOnInit() {
        this.loadRepositories();
    }

    loadRepositories() {
        // Dados mockados - substitua por chamada ao serviço real
        this.repositories = [
            {
                id: 1,
                name: 'Nome do Repositório',
                description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices.',
                analysisDate: '09/10/2025',
                paCount: 6
            },
            {
                id: 2,
                name: 'Nome do Repositório',
                description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices.',
                analysisDate: '09/10/2025',
                paCount: 6
            },
            {
                id: 3,
                name: 'Nome do Repositório',
                description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices.',
                analysisDate: '08/10/2025',
                paCount: 6
            }
        ];
        this.filteredRepositories = [...this.repositories];
    }

    onSearch(event: any) {
        const searchValue = event.target.value.toLowerCase();
        this.filteredRepositories = this.repositories.filter(repo =>
            repo.name.toLowerCase().includes(searchValue) ||
            repo.description.toLowerCase().includes(searchValue)
        );
    }

    onAbrir(repository: Repository) {
        console.log('Abrir repositório:', repository);
        this.router.navigate(['/repository', repository.id]);
    }

    onEditar(repository: Repository) {
        console.log('Editar repositório:', repository);
        // Implementar navegação ou ação
    }

    onExcluir(repository: Repository) {
        console.log('Excluir repositório:', repository);
        // Implementar confirmação e exclusão
        if (confirm(`Deseja realmente excluir o repositório "${repository.name}"?`)) {
            this.repositories = this.repositories.filter(r => r.id !== repository.id);
            this.filteredRepositories = this.filteredRepositories.filter(r => r.id !== repository.id);
        }
    }
}

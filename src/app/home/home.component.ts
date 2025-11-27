import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {
    searchQuery: string = '';

    constructor(private router: Router) { }

    onSearch() {
        if (this.searchQuery.trim()) {
            console.log('Buscando:', this.searchQuery);
            // Implementar lógica de busca aqui
        }
    }

    goToMyRepositories() {
        console.log('Navegando para Meus Repositórios');
        this.router.navigate(['/repositories']);
    }

    findArtifacts() {
        console.log('Procurando artefatos');
        this.router.navigate(['/repository', 1]);
    }
}

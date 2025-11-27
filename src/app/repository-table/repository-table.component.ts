import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface RepoItem {
    id: number;
    location: string;
    type: 'Código' | 'Tabela' | 'Outro';
    element: string;
    score: number; // 0-100
    selected?: boolean;
}

@Component({
    selector: 'app-repository-table',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './repository-table.component.html',
    styleUrls: ['./repository-table.component.css']
})
export class RepositoryTableComponent implements OnInit {
    repositoryName = 'Repositório Exemplo - Java';
    items: RepoItem[] = [];
    displayedItems: RepoItem[] = [];
    filterType: string = 'Todos';
    selectAllChecked: boolean = false;

    ngOnInit(): void {
        this.loadMockItems();
        this.applyFilter();
    }

    loadMockItems() {
        // Dados de exemplo - troque por chamada ao serviço real
        this.items = [
            { id: 1, location: 'src/services/ExService1.java', type: 'Código', element: 'Código', score: 92 },
            { id: 2, location: 'src/services/ExService2.sql', type: 'Tabela', element: 'Código', score: 17 },
            { id: 3, location: 'src/services/ExService3.java', type: 'Código', element: 'Código', score: 56 },
            { id: 4, location: 'src/services/ExService4.java', type: 'Código', element: 'Código', score: 94 },
            { id: 5, location: 'src/services/ExService5.java', type: 'Código', element: 'Código', score: 88 },
            { id: 6, location: 'src/services/ExService6.java', type: 'Código', element: 'Código', score: 53 },
            { id: 7, location: 'src/services/ExService7.sql', type: 'Tabela', element: 'Código', score: 76 }
        ];
        // inicializar selected=false
        this.items.forEach(i => i.selected = false);
    }

    applyFilter() {
        if (this.filterType === 'Todos') {
            this.displayedItems = [...this.items];
        } else {
            this.displayedItems = this.items.filter(i => i.type === this.filterType);
        }
        // reset select all when filtering
        this.selectAllChecked = this.displayedItems.length > 0 && this.displayedItems.every(i => i.selected);
    }

    toggleSelectAll() {
        this.selectAllChecked = !this.selectAllChecked;
        this.displayedItems.forEach(i => i.selected = this.selectAllChecked);
    }

    onRowCheckboxChange() {
        // atualizar o estado do selectAllChecked
        this.selectAllChecked = this.displayedItems.length > 0 && this.displayedItems.every(i => i.selected);
    }

    resolveSelected() {
        const selected = this.items.filter(i => i.selected);
        if (selected.length === 0) {
            alert('Selecione ao menos um item para resolver.');
            return;
        }

        const confirmed = confirm(`Deseja resolver ${selected.length} item(s) selecionado(s)?`);
        if (!confirmed) return;

        // Exemplo: remover os itens resolvidos da lista
        const selectedIds = new Set(selected.map(s => s.id));
        this.items = this.items.filter(i => !selectedIds.has(i.id));
        this.applyFilter();

        alert(`${selected.length} item(s) resolvido(s).`);
    }

    formatScore(score: number) {
        return `${score}%`;
    }
}

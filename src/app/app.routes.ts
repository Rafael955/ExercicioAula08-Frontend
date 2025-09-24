import { Routes } from '@angular/router';
import { CadastroProdutosComponent } from './components/pages/cadastro-produtos/cadastro-produtos.component';
import { ConsultarProdutosComponent } from './components/pages/consultar-produtos/consultar-produtos.component';
import { EditarProdutosComponent } from './components/pages/editar-produtos/editar-produtos.component';
import { DetalhesProdutosComponent } from './components/pages/detalhes-produtos/detalhes-produtos.component';
import { ExcluirProdutosComponent } from './components/pages/excluir-produtos/excluir-produtos.component';

export const routes: Routes = [
    {
        path: 'cadastro-produto',
        component: CadastroProdutosComponent
    },
    {
        path: 'editar-produto/:id',
        component: EditarProdutosComponent
    },
    {
        path: 'detalhes-produto/:id',
        component: DetalhesProdutosComponent
    },
    {
        path: 'excluir-produto/:id',
        component: ExcluirProdutosComponent
    },
    {
        path: 'consultar-produtos',
        component: ConsultarProdutosComponent
    },
    { 
        path: '',   
        pathMatch: 'full',
        redirectTo: '/consultar-produtos' 
    }
];

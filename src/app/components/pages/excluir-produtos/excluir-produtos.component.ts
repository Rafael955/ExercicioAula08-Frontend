import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-excluir-produtos',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './excluir-produtos.component.html',
  styleUrl: './excluir-produtos.component.css'
})
export class ExcluirProdutosComponent {
 
  produtoId: any = '';
  produto: any = '';

  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ngOnInit() {
    this.produtoId = this.route.snapshot.paramMap.get('id') as string;

    this.http.get(`http://localhost:5083/api/produtos/obter-produto/${this.produtoId}`)
      .subscribe((data) => {
        this.produto = data as any;
        console.log(data);
      });
  }

  removerProduto() {
    if(confirm(`Deseja realmente excluir o produto ${this.produto.nome}?`)) {
      this.http.delete(`http://localhost:5083/api/produtos/remover-produto/${this.produtoId}`)
        .subscribe({
          next: (data: any) => {
            alert(`O produto ${data.nome} foi excluido com sucesso!`);
            this.router.navigate(['/consultar-produtos']);
          },
          error: (err: any)=> {
            alert(err.message);
            console.error(err);
          }
        })
    }
  }
}

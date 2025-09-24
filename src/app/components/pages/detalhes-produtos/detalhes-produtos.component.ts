import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-detalhes-produtos',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './detalhes-produtos.component.html',
  styleUrl: './detalhes-produtos.component.css'
})
export class DetalhesProdutosComponent {
 
  produtoId: any = '';
  produto: any = '';

  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);

  ngOnInit() {
    this.produtoId = this.route.snapshot.paramMap.get('id') as string;

    this.http.get(`http://localhost:5083/api/produtos/obter-produto/${this.produtoId}`)
      .subscribe((data) => {
        this.produto = data as any;
      });
  }
}

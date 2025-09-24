import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-consultar-produtos',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './consultar-produtos.component.html',
  styleUrl: './consultar-produtos.component.css'
})
export class ConsultarProdutosComponent {

  produtos: any[] = [];

  private http = inject(HttpClient);

  ngOnInit() {
    this.http.get(`http://localhost:5083/api/produtos/listar-produtos`)
      .subscribe({
        next: (data: any) => {
          this.produtos = data as any[];
          console.log(this.produtos);
        },
        error: (err: any) => {
          alert(err.error.message);
          console.log(err.error.message);
        }
      })
  }
}

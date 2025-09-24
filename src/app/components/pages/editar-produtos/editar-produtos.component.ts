import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CustomValidators } from '../../../validators/custom-validators';

@Component({
  selector: 'app-editar-produtos',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './editar-produtos.component.html',
  styleUrl: './editar-produtos.component.css'
})
export class EditarProdutosComponent {

  produtoId: any = '';
  produto: any = '';
  
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);

  ngOnInit() {
    this.produtoId = this.route.snapshot.paramMap.get('id') as string;

    this.http.get(`http://localhost:5083/api/produtos/obter-produto/${this.produtoId}`)
      .subscribe((data: any) => {
      
        this.form.patchValue({
          nome: data.nome,
          preco: String(data.preco.toFixed(2)).replace('.',','),
          quantidade: data.quantidade
        });
      });
  }

  form = new FormGroup({
    nome: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(120)
    ]),
    preco: new FormControl('', [
      Validators.required,
      CustomValidators.precoPattern(),
      CustomValidators.minDecimal(0.01)
    ]),
    quantidade: new FormControl('', [
      Validators.required,
      Validators.min(0),
      Validators.max(500)
    ]),
  });

  onSubmit(): void {
      // Obter o valor do preço como string
      let precoString = this.form.get('preco')?.value;

      if(precoString === undefined || precoString === null) {
        precoString = "0";
      }

      // Converter a string do preço: substituir vírgula por ponto
      const precoParaBackend = parseFloat(precoString.replace(',', '.')); 

      const produtoParaEnviar = {
        Nome: this.form.get('nome')?.value,
        Preco: precoParaBackend, 
        Quantidade: this.form.get('quantidade')?.value
      };

    this.http.put(`http://localhost:5083/api/produtos/atualizar-produto/${this.produtoId}`, produtoParaEnviar)
      .subscribe({
        next: (data: any) => {
          var produto = data.nome;
          alert(`O produto ${produto} foi editado com sucesso!`);
          console.log(data);
        },
        error:(err: any) => {
          alert(err.message);
          console.log(err);
          console.log(this.form.value);
        }
      });
  }
}

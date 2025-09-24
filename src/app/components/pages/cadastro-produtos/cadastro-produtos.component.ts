import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CustomValidators } from '../../../validators/custom-validators';

@Component({
  selector: 'app-cadastro-produtos',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './cadastro-produtos.component.html',
  styleUrl: './cadastro-produtos.component.css'
})
export class CadastroProdutosComponent {

  private http = inject(HttpClient);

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
      const precoParaBackend = parseFloat(precoString.replace(',', '.')); // Ex: 123.45 como número

      const produtoParaEnviar = {
        Nome: this.form.get('nome')?.value,
        Preco: precoParaBackend, // <--- AQUI ESTÁ A MUDANÇA CRÍTICA
        Quantidade: this.form.get('quantidade')?.value
      };

    this.http.post(`http://localhost:5083/api/produtos/criar-produto`, produtoParaEnviar)
      .subscribe({
        next: (data: any) => {
          var produto = data.nome;
          alert(`O produto ${produto} foi cadastrado com sucesso!`);
          console.log(data);
          this.form.reset();
        },
        error:(err: any) => {
          alert(err.message);
          console.log(err);
          console.log(this.form.value);
        }
      });
  }
}

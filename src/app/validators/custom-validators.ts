import { AbstractControl, ValidatorFn, Validators } from '@angular/forms';

export class CustomValidators {

  static minDecimal(min: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const value = control.value;

      // 1. Lidar com valores nulos/vazios:
      // Se o campo não é required e está vazio, ou se required vai pegar, retorne null.
      // O Validators.required deve ser o primeiro a agir se o campo pode ser vazio.
      if (value === null || value === undefined || value === '') {
        return null;
      }

      // 2. Garantir que é uma string antes de tentar 'replace'
      if (typeof value !== 'string') {
        // Se por algum motivo não for string, tenta usar o Validators.min padrão
        // (Isso é uma fallback, o ideal é que seja string)
        return Validators.min(min)(control);
      }

      // 3. Substituir vírgula por ponto para a conversão numérica
      const cleanedValue = value.replace(',', '.');
      const numericValue = parseFloat(cleanedValue);

      // 4. Validar se é um número válido e se atende ao mínimo
      if (isNaN(numericValue) || numericValue < min) {
        // Retorna o erro 'minDecimal' se não for um número ou se for menor que o mínimo
        return { 'minDecimal': { min: min, actual: numericValue } };
      }

      return null; // A validação passou
    };
  }

  // Seu regex pattern para preço (mantenha ele, ou use o do Exercício anterior)
  static precoPattern(): ValidatorFn {
    return Validators.pattern(/^\d{1,6}(,\d{1,2})?$/);
  }
}
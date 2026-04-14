import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProdutoService } from '../../services/produto.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cadastrar-produto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastrar-produto.component.html',
  styleUrl: './cadastrar-produto.component.css'
})
export class CadastrarProdutoComponent {

  nome: string = '';
  preco: number = 0;
  quantidade: number = 0;

  constructor(
    private router: Router,
    private produtoService: ProdutoService
  ) {}

  cadastrar() {
    const produto = {
      nome: this.nome,
      preco: this.preco,
      quantidade: this.quantidade
    };

    this.produtoService.cadastrarProduto(produto).subscribe(() => {
      console.log('Produto cadastrado!');
      this.router.navigate(['/']);
    });
  }

  voltarLista() {
    this.router.navigate(['/']);
  }
}
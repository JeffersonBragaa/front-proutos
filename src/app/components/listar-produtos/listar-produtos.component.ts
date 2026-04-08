import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutoService } from '../../services/produto.service'; 

@Component({
  selector: 'app-listar-produtos',
  imports: [CommonModule],
  templateUrl: './listar-produtos.component.html',
  styleUrl: './listar-produtos.component.css'
})
export class ListarProdutosComponent {
  constructor(private proutosService: ProdutoService) {}

  produtos: any[] = [];

  ngOnInit(){
    console.log('Inciou corretamente')
    this.carregarProdutos();
  }

  carregarProdutos(){
    this.proutosService.getProdutos().subscribe((dados: any) =>{
      console.log('dados:' , dados);
      this.produtos = dados.produtos;
    })
  }
}

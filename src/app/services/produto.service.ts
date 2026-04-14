import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
 
@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private api = 'http://localhost:3000/'; 

  constructor(private http: HttpClient) { }

  cadastrarProduto(produto: any) {
    let url = this.api + 'cadastrar-produto';
    return this.http.post(url, produto);
  }

  getProdutos(){
    let url = this.api + 'produtos-cadastrados';
    return this.http.get(url);
  }
}

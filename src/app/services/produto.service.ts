import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
 
@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private api = 'http://localhost:3000/produtos-cadastrados'; 

  constructor(private http: HttpClient) { }

  getProdutos(){
    return this.http.get(this.api);
  }
}

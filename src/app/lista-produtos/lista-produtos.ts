import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProdutoModel } from '../models/produto.model';
import { ProdutoService } from '../services/produto.service';

@Component({
  selector: 'app-lista-produtos',
  imports: [CurrencyPipe],
  templateUrl: './lista-produtos.html',
  styleUrl: './lista-produtos.css',
})
export class ListaProdutos implements OnInit {
  private produtoService = inject(ProdutoService);
  private router = inject(Router);

  produtos: ProdutoModel[] = [];
  carregando = false;
  mensagemErro = '';
  idEmExclusao?: number;

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.produtoService.get().subscribe({
      next: (produtos) => {
        this.produtos = produtos;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar produtos:', erro);
        this.mensagemErro = 'Erro ao buscar produtos. Verifique se a API está rodando e se o token é válido.';
        this.carregando = false;
      },
    });
  }

  editarProduto(id: number): void {
    this.router.navigate(['/produtos/editar', id]);
  }

  excluirProduto(id: number): void {
    const confirmouExclusao = confirm('Deseja realmente excluir este produto?');

    if (!confirmouExclusao) {
      return;
    }

    this.idEmExclusao = id;
    this.mensagemErro = '';

    this.produtoService.excluir(id).subscribe({
      next: () => {
        this.idEmExclusao = undefined;
        this.carregarProdutos();
      },
      error: (erro) => {
        console.error('Erro ao excluir produto:', erro);
        this.mensagemErro = 'Erro ao excluir produto. Confira a rota da API e tente novamente.';
        this.idEmExclusao = undefined;
      },
    });
  }
}

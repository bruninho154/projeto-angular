import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoModel } from '../models/produto.model';
import { ProdutoService } from '../services/produto.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-editar-produto',
  imports: [CurrencyPipe],
  templateUrl: './editar-produto.html',
  styleUrl: './editar-produto.css',
})
export class EditarProdutoComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private produtoService = inject(ProdutoService);

  produto?: ProdutoModel;
  carregando = true;
  mensagemErro = '';

  ngOnInit(): void {
    const id = this.buscarIdDaRota();

    if (id === null) {
      this.carregando = false;
      this.mensagemErro = 'Id de produto inválido.';
      return;
    }

    this.buscarProduto(id);
  }

  private buscarIdDaRota(): number | null {
    const idParametro = this.activatedRoute.snapshot.paramMap.get('id');
    const id = Number(idParametro);

    if (!idParametro || !Number.isInteger(id) || id <= 0) {
      return null;
    }

    return id;
  }

  private buscarProduto(id: number): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.produtoService.buscarPorId(id).subscribe({
      next: (produto) => {
        this.produto = produto;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar produto:', erro);
        this.mensagemErro = 'Erro ao carregar os dados do produto. Confira se a API está rodando e se o id existe.';
        this.carregando = false;
      },
    });
  }

  voltar(): void {
    this.router.navigate(['/lista-produtos']);
  }
}

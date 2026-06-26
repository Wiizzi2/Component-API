import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IProduto } from '../../model/Produto.model';
import { Produtos } from '../../services/produtos';

@Component({
  selector: 'app-camisetas',
  standalone: false,
  templateUrl: './camisetas.html',
  styleUrl: './camisetas.css',
})
export class Camisetas implements OnInit {
  camisetas: IProduto[] = [];

  private service = inject(Produtos);
  private cd = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.service.buscarTodos().subscribe(dados => {
      this.camisetas = dados;
      this.cd.detectChanges();
    });
  }
}

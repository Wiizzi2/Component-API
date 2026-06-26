import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IProduto } from '../../model/Produto.model';
import { Produtos } from '../../services/produtos';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  camisetas: IProduto[] = [];

  private service = inject(Produtos);
  private cd = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.service.buscarTodos().subscribe(dados => {
      this.camisetas = dados.slice(0, 4);
      this.cd.detectChanges();
    });
  }
}

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../services/categoria';
import { Categoria } from '../../models/categoria.model';
@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.html'
})
export class Categorias implements OnInit {
  lista: Categoria[] = [];
  nueva: Categoria = { nombre: '', descripcion: '' };
  constructor(private service: CategoriaService, private cdr: ChangeDetectorRef) { }
  ngOnInit() { this.cargar(); }
  cargar() {
    this.service.listar().subscribe(data => {
      this.lista = data;
      this.cdr.detectChanges()
    });
  }
  registrar() {
    this.service.guardar(this.nueva).subscribe(() => {
      this.cargar();
      this.nueva = { nombre: '', descripcion: '' };
    });
  }
  borrar(id?: number) {
    if (id) this.service.eliminar(id).subscribe(() => this.cargar());
  }
}
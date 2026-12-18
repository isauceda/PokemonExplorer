
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pokemon } from '../../services/pokemon';
import { Pokemon as PokemonModel } from '../../models/pokemon';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css'
})
export class PokemonList implements OnInit {

  pokemones: PokemonModel[] = [];
  busqueda = '';
  cargando = true;

  constructor(private pokemonService: Pokemon) {}

  ngOnInit(): void {
    this.pokemonService.obtenerPokemones().subscribe({
      next: (respuesta) => {
        this.pokemones = respuesta.results.map((pokemon) => {
          const id = Number(
            pokemon.url.split('/').filter(Boolean).pop()
          );

          return {
            ...pokemon,
            id,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
          };
        });

        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al consultar Pokémon:', error);
        this.cargando = false;
      }
    });
  }

  get pokemonesFiltrados(): PokemonModel[] {
    return this.pokemones.filter(pokemon =>
      pokemon.name.toLowerCase().includes(
        this.busqueda.toLowerCase()
      )
    );
  }
}


import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PokemonList } from './components/pokemon-list/pokemon-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PokemonList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}

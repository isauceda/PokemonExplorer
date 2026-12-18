
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PokemonResponse } from '../models/pokemon';

@Injectable({
  providedIn: 'root'
})
export class Pokemon {

  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  obtenerPokemones(): Observable<PokemonResponse> {
    return this.http.get<PokemonResponse>(
      `${this.apiUrl}?limit=30&offset=0`
    );
  }
}

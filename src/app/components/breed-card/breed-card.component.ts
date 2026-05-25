import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Breed } from '../../models/breed.interface';
import { BreedsService } from '../../services/breeds.service';

@Component({
  selector: 'app-breed-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './breed-card.component.html',
  styleUrl: './breed-card.component.scss',
})
export class BreedCardComponent {
  @Input() breed!: Breed;

  constructor(
    private router: Router,
    private breedsService: BreedsService
  ) {}

  getImageUrl(): string {
    return this.breed.reference_image_id
      ? this.breedsService.getImageUrl(this.breed.reference_image_id)
      : 'assets/no-image.png';
  }

  goToDetail(): void {
    this.router.navigate(['/breeds', this.breed.id]);
  }
}

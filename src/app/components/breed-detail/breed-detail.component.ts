import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BreedsService } from '../../services/breeds.service';
import { Breed } from '../../models/breed.interface';

interface Trait {
  label: string;
  value: number;
}

@Component({
  selector: 'app-breed-detail',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatExpansionModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './breed-detail.component.html',
  styleUrl: './breed-detail.component.scss',
})
export class BreedDetailComponent implements OnInit {
  breed = signal<Breed | null>(null);
  loading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private breedsService: BreedsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.breedsService.getBreedById(id).subscribe({
        next: (data) => {
          this.breed.set(data);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
    }
  }

  getImageUrl(): string {
    const b = this.breed();
    return b?.reference_image_id
      ? this.breedsService.getImageUrl(b.reference_image_id)
      : 'assets/no-image.png';
  }

  getTraits(): Trait[] {
    const b = this.breed();
    if (!b) return [];
    return [
      { label: 'Adaptabilidad', value: b.adaptability },
      { label: 'Nivel de afecto', value: b.affection_level },
      { label: 'Amigable con niños', value: b.child_friendly },
      { label: 'Amigable con perros', value: b.dog_friendly },
      { label: 'Nivel de energía', value: b.energy_level },
      { label: 'Necesidades de aseo', value: b.grooming },
      { label: 'Problemas de salud', value: b.health_issues },
      { label: 'Inteligencia', value: b.intelligence },
      { label: 'Nivel de pelo', value: b.shedding_level },
      { label: 'Necesidades sociales', value: b.social_needs },
      { label: 'Amigable con extraños', value: b.stranger_friendly },
      { label: 'Vocalización', value: b.vocalisation },
    ];
  }

  traitPercent(value: number): number {
    return (value / 5) * 100;
  }

  goBack(): void {
    this.router.navigate(['/breeds']);
  }
}

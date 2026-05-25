import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { trigger, transition, query, stagger, animate, style } from '@angular/animations';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { BreedCardComponent } from '../breed-card/breed-card.component';
import { BreedsService } from '../../services/breeds.service';
import { Breed } from '../../models/breed.interface';

@Component({
  selector: 'app-breed-list',
  standalone: true,
  imports: [
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatToolbarModule,
    BreedCardComponent,
  ],
  templateUrl: './breed-list.component.html',
  styleUrl: './breed-list.component.scss',
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(60, [
            animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
          ]),
        ], { optional: true }),
      ]),
    ]),
  ],
})
export class BreedListComponent implements OnInit {
  breeds = signal<Breed[]>([]);
  loading = signal(true);
  viewMode = signal<'cards' | 'table'>('cards');
  displayedColumns = ['name', 'origin', 'life_span', 'temperament', 'actions'];

  constructor(
    private breedsService: BreedsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.breedsService.getBreeds().subscribe({
      next: (data) => {
        this.breeds.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  toggleView(): void {
    this.viewMode.set(this.viewMode() === 'cards' ? 'table' : 'cards');
  }

  goToDetail(id: string): void {
    this.router.navigate(['/breeds', id]);
  }

  getImageUrl(imageId: string): string {
    return this.breedsService.getImageUrl(imageId);
  }
}

import { Component, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileStoreService } from '../../../services/profile-store-service.service';
import { Item } from '../../../core/models/item';

@Component({
  selector: 'app-collection-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collection-item.component.html',
})
export class CollectionItemComponent {


  item = input.required<Item>();
  profileId = input.required<number>();

  private profileStore = inject(ProfileStoreService);

  toggleCompleted() {
    this.profileStore.toggleCompleted(this.profileId(), this.item().id);
    console.log('Item marcado/desmarcado como completado');
  }

  toggleFavorite() {
    this.profileStore.toggleFavorite(this.profileId(), this.item());
    console.log('Item agregado/removido de favoritos');
  }

  onImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    target.src = 'assets/test-images/no_image.jpg';
  }
}

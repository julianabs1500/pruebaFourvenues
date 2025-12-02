import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CollectionService } from '../../../../services/collection.service';
import { ProfileStoreService } from '../../../../services/profile-store-service.service';
import { Item } from '../../../../core/models/item';
import { toSignal } from '@angular/core/rxjs-interop';
import { CollectionItemComponent } from '../../../components/collection-item/collection-item.component';
import { CollectionFilterComponent } from '../../../components/collection-filter-component/collection-filter-component.component';

@Component({
  selector: 'app-collection-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CollectionItemComponent, CollectionFilterComponent],
  templateUrl: './collection-list.component.html',
})
export class CollectionListComponent implements OnInit {
  private svc = inject(CollectionService);
  private fb = inject(FormBuilder);
  private profileStore = inject(ProfileStoreService);

  profileId = signal(this.profileStore.selectedProfileId());

  itemsSignal = toSignal(this.svc.getAll(), { initialValue: [] as Item[] });

  form = this.fb.group({
    query: [''],
    type: ['all'],
    onlyCompleted: [false],
    onlyFavorites: [false],
    categories: [[] as string[]]
  });

  typeSignal = signal(this.form.get('type')?.value ?? 'all');
  filterSignal = signal(this.form.value);

  constructor() {

    this.form.valueChanges.subscribe(v => this.filterSignal.set(v));

    this.form.get('type')?.valueChanges.subscribe(typeValue => {
      const type = typeValue ?? 'all';
      this.typeSignal.set(type);

      const validCategories = this.getCategoriesByType(type);
      const selectedCategories: string[] = this.form.get('categories')?.value || [];
      const filtered = selectedCategories.filter(c => validCategories.includes(c));
      this.form.get('categories')?.setValue(filtered, { emitEvent: false });
    });
  }

  ngOnInit() {
    this.form.get('onlyCompleted')?.valueChanges.subscribe(val => {
      if (val) {
        this.form.get('onlyFavorites')?.setValue(false, { emitEvent: false });
      }
    });

    this.form.get('onlyFavorites')?.valueChanges.subscribe(val => {
      if (val) {
        this.form.get('onlyCompleted')?.setValue(false, { emitEvent: false });
      }
    });
  }


  filteredItems = computed(() => {
    const items = this.itemsSignal();
    const f = this.filterSignal();
    const profile = this.profileStore.getData(this.profileId());

    return items.filter(item => {
      if (f.query && !item.name.toLowerCase().includes(f.query.toLowerCase())) return false;
      if (f.type !== 'all' && item.type !== f.type) return false;
      if (f.categories && f.categories.length > 0) {
        if (!f.categories.some(c => item.categories.includes(c))) return false;
      }
      if (f.onlyCompleted && !profile.completed.includes(item.id)) return false;
      if (f.onlyFavorites && !profile.favorites.some(fav => fav.id === item.id)) return false;
      return true;
    });
  });

  filteredCategories = computed(() => {
    const type = this.typeSignal();
    return this.getCategoriesByType(type);
  });

  private getCategoriesByType(type: string): string[] {
    const items = this.itemsSignal();
    const filtered = type === 'all' ? items : items.filter(item => item.type === type);
    const set = new Set<string>();
    filtered.forEach(item => item.categories.forEach(c => set.add(c)));
    return Array.from(set).sort();
  }

  trackById(index: number, item: Item) {
    return item.id;
  }

  toggleCompleted(item: Item) {
    this.profileStore.toggleCompleted(this.profileId(), item.id);
  }

  toggleFavorite(item: Item) {
    this.profileStore.toggleFavorite(this.profileId(), item);
  }
}

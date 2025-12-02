import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-collection-filter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './collection-filter-component.component.html',
})
export class CollectionFilterComponent {
  @Input() form!: FormGroup;
  @Input() categories: string[] = [];

  toggleCategory(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const value = checkbox.value;

    const current = this.form.value.categories || [];

    if (checkbox.checked) {
      this.form.patchValue({ categories: [...current, value] });
    } else {
      this.form.patchValue({ categories: current.filter((c: string) => c !== value) });
    }
  }

}

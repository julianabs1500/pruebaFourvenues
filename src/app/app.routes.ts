import { Routes } from '@angular/router';
import { ProfileSelectionPageComponent } from './features/profiles/pages/profile-selection-page/profile-selection-page.component';
import { CollectionListComponent } from './features/profiles/pages/collection-list/collection-list.component';

export const routes: Routes = [
    {
        path: '',
        component: ProfileSelectionPageComponent
    },
    {
        path: 'collection-list',
        component: CollectionListComponent
    },
    { path: '**', redirectTo: '', pathMatch: 'full' },
];

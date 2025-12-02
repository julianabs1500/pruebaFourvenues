import { Injectable, signal } from '@angular/core';
import { Item, Profile } from '../core/models/item';



@Injectable({
  providedIn: 'root',
})
export class ProfileStoreService {

  profiles = signal<Profile[]>(this.loadProfiles());
  selectedProfileId = signal<number>(this.loadSelectedProfile()?.id ?? 1);

  get selectedProfile(): Profile {
    return this.profiles().find(p => p.id === this.selectedProfileId())!;
  }

  getData(profileId: number): Profile {
    const profile = this.profiles().find(p => p.id === profileId);
    if (!profile) throw new Error(`Profile ${profileId} not found`);

    if (!profile.favorites) profile.favorites = [];
    if (!profile.completed) profile.completed = [];

    return profile;
  }


  toggleFavorite(profileId: number, item: Item) {
    const profiles = [...this.profiles()];
    const profile = profiles.find(p => p.id === profileId);
    if (!profile) return;

    // asegurar arrays
    if (!profile.favorites) profile.favorites = [];
    if (!profile.completed) profile.completed = [];

    const exists = profile.favorites.some(f => f.id === item.id);

    if (exists) {
      profile.favorites = profile.favorites.filter(f => f.id !== item.id);
    } else {
      profile.favorites.push(item);
    }

    this.saveProfiles(profiles);
    this.profiles.set(profiles);

    if (profile.id === this.selectedProfileId()) {
      this.saveSelectedProfile(profile);
    }
  }

  toggleCompleted(profileId: number, itemId: string) {
    const profiles = [...this.profiles()];
    const profile = profiles.find(p => p.id === profileId);
    if (!profile) return;

    if (!profile.completed) profile.completed = [];

    const exists = profile.completed.includes(itemId);

    if (exists) {
      profile.completed = profile.completed.filter(id => id !== itemId);
    } else {
      profile.completed.push(itemId);
    }

    this.saveProfiles(profiles);
    this.profiles.set(profiles);

    if (profile.id === this.selectedProfileId()) {
      this.saveSelectedProfile(profile);
    }
  }

  private saveProfiles(profiles: Profile[]) {
    localStorage.setItem('profiles', JSON.stringify(profiles));
  }

  private loadProfiles(): Profile[] {
    const stored = localStorage.getItem('profiles');
    if (!stored) return [];
    const profiles: Profile[] = JSON.parse(stored);

    profiles.forEach(p => {
      if (!p.favorites) p.favorites = [];
      if (!p.completed) p.completed = [];
    });

    return profiles;
  }

  private saveSelectedProfile(profile: Profile) {
    localStorage.setItem('selectedProfile', JSON.stringify(profile));
  }

  private loadSelectedProfile(): Profile | null {
    const stored = localStorage.getItem('selectedProfile');
    if (!stored) return null;
    const profile: Profile = JSON.parse(stored);

    if (!profile.favorites) profile.favorites = [];
    if (!profile.completed) profile.completed = [];

    return profile;
  }
}

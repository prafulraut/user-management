import { Component } from '@angular/core';
import { User } from '../user';
import { UserService } from '../user.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
  users: User[] = [];
  filtered: User[] = [];
  searchQuery = '';
  activeTab: 'All' | 'Active' | 'In-Active' = 'All';
  loading = false;
  error: string | null = null;

  page = 1;
  pageSize = 6;
  totalPages = 1;
  selectedUser: User | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;
    this.userService.fetchUsers()
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: users => {
          this.users = users;
          this.applyFilters();
        },
        error: err => {
          this.error = 'Failed to load users. Please try again later.';
        }
      });
  }

  applyFilters(): void {
    const q = this.searchQuery.trim().toLowerCase();
    this.filtered = this.users.filter(user => {
      const matchesSearch = !q ||
        user.name.toLowerCase().includes(q) ||
        user.username.toLowerCase().includes(q);
      const matchesTab = this.activeTab === 'All' || user.status === this.activeTab;
      return matchesSearch && matchesTab;
    });

    this.totalPages = Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
    this.page = 1;
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  setTab(tab: 'All' | 'Active' | 'In-Active'): void {
    this.activeTab = tab;
    this.applyFilters();
  }

  get pagedUsers(): User[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  goToPage(p: number): void {
    if (p < 1 || p > this.totalPages) return;
    this.page = p;
  }

  openDetail(user: User): void {
    this.selectedUser = user;
  }

  closeDetail(): void {
    this.selectedUser = null;
  }
}

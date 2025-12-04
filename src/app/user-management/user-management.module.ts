import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserManagementRoutingModule } from './user-management-routing.module';
import { UserListComponent } from '../user-list/user-list.component';
import { UserCardComponent } from '../user-card/user-card.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [UserCardComponent,UserListComponent],
  imports: [
    CommonModule,
    UserManagementRoutingModule,
    FormsModule,
  ]
})
export class UserManagementModule { }

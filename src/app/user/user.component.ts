import { Component, Input, input, computed, Output, EventEmitter } from '@angular/core';
//import {DUMMY_USERS} from '../dummy-users'

//const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  // @Input({ required: true }) id!: string;
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  @Input({ required: true }) user!: {
    id: string;
    avatar: string;
    name: string;
  };
  @Output() select = new EventEmitter();
  //avatar = input.required<string>();
  //name = input.required<string>();
  //selected User = signal(DUMMY_;USERS[randomIndex]);
  // imagePath = computed(() =>'assets/users/' +this.avatar() )
  get imagePath() {
    return 'assets/users/' + this.user.avatar
  }

  onSelectUser() {
    this.select.emit(this.user.id);



    // const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
    // this.selectedUser.set(DUMMY_USERS[randomIndex]);

  }
}

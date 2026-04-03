import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {

  @Input() chats: any[] = [];
  @Output() chatSelected = new EventEmitter<any>();
  @Output() newChat = new EventEmitter<string>();

  newChatName = '';

  select(chat: any) {
    this.chatSelected.emit(chat);
  }

  createChat() {
    if (!this.newChatName.trim()) return;
    this.newChat.emit(this.newChatName);
    this.newChatName = '';
  }
}
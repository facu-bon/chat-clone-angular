import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { ChatWindow } from '../../components/chat-window/chat-window';

@Component({
  standalone: true,
  imports: [Sidebar, ChatWindow],
  templateUrl: './chats.html',
  styleUrl: './chats.css'
})
export class Chats {

chats = [
  {
    id: 1,
    name: 'Juan',
    online: true,
    messages: [
      { text: 'Hola', from: 'app', time: new Date() },
      { text: 'Todo bien?', from: 'app', time: new Date() }
    ]
  },
  {
    id: 2,
    name: 'Ana',
    online: false,
    messages: [
      { text: 'Che, después vemos lo del laburo', from: 'user', time: new Date() },
      { text: 'Dale 👍', from: 'app', time: new Date() }
    ]
  },
  {
    id: 3,
    name: 'Pedro',
    online: true,
    messages: [
      { text: 'Viste el partido?', from: 'app', time: new Date() },
      { text: 'Una locura', from: 'user', time: new Date() }
    ]
  }
];
  selectedChat: any = this.chats[0];

  selectChat(chat: any) {
    this.selectedChat = chat;
  }

  createChat(name: string) {
    this.chats = [
      ...this.chats,
      {
        id: Date.now(),
        name,
        online: Math.random() > 0.5,
        messages: []
      }
    ];
  }
}
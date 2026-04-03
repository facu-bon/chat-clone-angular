import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { ChatWindow } from '../../components/chat-window/chat-window';
import { OnInit } from '@angular/core';


@Component({
  standalone: true,
  imports: [Sidebar, ChatWindow],
  templateUrl: './chats.html',
  styleUrl: './chats.css'
})
export class Chats  implements OnInit {
  ngOnInit() {
  const data = localStorage.getItem('chats');

  if (data) {
    this.chats = JSON.parse(data);

    this.chats.forEach((chat: any) => {
      chat.messages.forEach((msg: any) => {
        msg.time = new Date(msg.time);
      });
    });

    this.selectedChat = this.chats[0];
  }
}

chats = [
  {
    id: 1,
    name: 'Juan',
    avatar : 'https://randomuser.me/api/portraits/men/1.jpg',
    online: true,
    messages: [
      { text: 'Hola', from: 'app', time: new Date() },
      { text: 'Todo bien?', from: 'app', time: new Date() }
    ]
  },
  {
    id: 2,
    name: 'Ana',
    avatar : 'https://randomuser.me/api/portraits/women/1.jpg',
    online: false,
    messages: [
      { text: 'Che, después vemos lo del laburo', from: 'user', time: new Date() },
      { text: 'Dale 👍', from: 'app', time: new Date() }
    ]
  },
  {
    id: 3,
    name: 'Pedro',
    avatar : 'https://randomuser.me/api/portraits/men/2.jpg',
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
  this.saveChats();
}

  createChat(name: string) {
    this.chats = [
      ...this.chats,
      {
        id: Date.now(),
        name,
        avatar : `https://randomuser.me/api/portraits/lego/${Math.floor(Math.random() * 10)}.jpg`,
        online: Math.random() > 0.5,
        messages: []
      }
    ];


    this.saveChats();
  }
  saveChats() {
  localStorage.setItem('chats', JSON.stringify(this.chats));
}
}
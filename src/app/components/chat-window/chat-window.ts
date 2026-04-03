import { DatePipe } from '@angular/common';
import { Component, Input, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './chat-window.html',
  styleUrl: './chat-window.css'
})
export class ChatWindow {

  @Input() chat: any;
  newMessage = '';
  @Output() updated = new EventEmitter<void>(); 
  constructor(private cdr: ChangeDetectorRef) { }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    this.chat.messages = [
      ...this.chat.messages,
      { text: this.newMessage, from: 'user', time: new Date() }
    ];

    const text = this.newMessage;
    this.newMessage = '';

    setTimeout(() => {
      this.chat.messages = [
        ...this.chat.messages,
        {
          text: this.getAutoReply(text),
          from: 'app',
          time: new Date()
        }
      ];

      this.cdr.detectChanges();
      this.updated.emit();
    }, 1000 + Math.random() * 2000);
    this.updated.emit();
  }

  getAutoReply(text: string) {
    const respuestas = [
      "Ok 👍",
      "No entendí",
      "Dale",
      "Después lo veo",
      "JAJA"
    ];

    return respuestas[Math.floor(Math.random() * respuestas.length)];
  }
}
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-timer-controls',
  imports: [],
  templateUrl: './timer-controls.html',
  styleUrl: './timer-controls.scss',
})

export class TimerControlsComponent {
  @Output() play = new EventEmitter<void>();
  @Output() pause = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();

  onPlay(): void {
    this.play.emit();
  }

  onPause(): void {
    this.pause.emit();
  }

  onReset(): void {
    this.reset.emit();
  }
}

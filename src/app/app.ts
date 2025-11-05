import { Component, ViewChild } from '@angular/core';
import { ProgressBar } from './progress-bar/progress-bar';
import { Countdown } from './countdown/countdown';
import { FormsModule } from '@angular/forms';
import { ProgressStatus } from './progress-status/progress-status';
import { TimerControlsComponent } from './timer-controls/timer-controls';

@Component({
  selector: 'app-root',
  imports: [ProgressBar, Countdown, FormsModule, TimerControlsComponent, ProgressStatus],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild('countdown') countdown!: Countdown;

  counterProgress:number = 0;
  totalCountdown:number = 15;
  currentTime: number = 15;

  updateProgress($event:number){
    this.counterProgress = (this.totalCountdown - $event)/this.totalCountdown*100;
  }

  countdownFinished(){
    console.log("El conteo finalizó");
  }
  onPlay() {
    this.countdown.resumeCountdown();
  }

  onPause() {
    this.countdown.pauseCountdown();
  }

  onReset() {
    this.countdown.startCountdown();
    this.counterProgress = 0;
  }
}

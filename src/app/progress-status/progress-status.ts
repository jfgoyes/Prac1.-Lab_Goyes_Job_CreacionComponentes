import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-status',
  imports: [],
  templateUrl: './progress-status.html',
  styleUrl: './progress-status.scss',
})
export class ProgressStatus {
  @Input() currentProgress: number = 0;
  @Input() currentCountdown: number = 0;
  @Input() totalCountdown: number = 15;

  getStatusMessage(): string {
    if (this.currentProgress >= 100) return '¡Completado!';
    if (this.currentProgress >= 75) return 'Casi terminado';
    if (this.currentProgress >= 50) return 'En progreso';
    if (this.currentProgress >= 25) return 'Iniciado';
    return 'Preparando...';
  }
}

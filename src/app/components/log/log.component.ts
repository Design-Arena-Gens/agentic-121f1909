import { Component, inject, effect, ElementRef, ViewChild } from '@angular/core';
import { TradingService, LogEntry } from '../../services/trading.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-log',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="h-full bg-black p-4 flex flex-col">
      <div class="text-xs text-cyber-accent mb-2 font-semibold tracking-wider">SYSTEM LOGS [LIVE]</div>
      <div #logContainer class="flex-1 overflow-y-auto font-mono text-xs space-y-1">
        @for (log of logs(); track log.timestamp) {
          <div class="flex gap-2" [class]="getLogClass(log.type)">
            <span class="text-gray-500">{{ log.timestamp | date:'HH:mm:ss.SSS' }}</span>
            <span class="flex-1">{{ log.message }}</span>
          </div>
        }
      </div>
    </div>
  `
})
export class LogComponent {
  @ViewChild('logContainer') private logContainer!: ElementRef<HTMLDivElement>;
  private readonly tradingService = inject(TradingService);
  protected readonly logs = this.tradingService.logs;

  constructor() {
    effect(() => {
      this.logs();
      setTimeout(() => this.scrollToBottom(), 0);
    });

    this.initializeSystemLogs();
  }

  /**
   * Returns CSS class based on log type
   * @param type Log severity type
   * @returns CSS class string
   */
  protected getLogClass(type: LogEntry['type']): string {
    const classes: Record<LogEntry['type'], string> = {
      info: 'text-cyan-400',
      success: 'text-green-400',
      error: 'text-red-400'
    };
    return classes[type];
  }

  /**
   * Scrolls log container to bottom with O(1) complexity
   */
  private scrollToBottom(): void {
    if (this.logContainer?.nativeElement) {
      this.logContainer.nativeElement.scrollTop = this.logContainer.nativeElement.scrollHeight;
    }
  }

  /**
   * Initializes system with startup logs
   */
  private initializeSystemLogs(): void {
    this.tradingService.addLog('X0 Protocol initialized', 'success');
    this.tradingService.addLog('Chart engine online', 'success');
    this.tradingService.addLog('Awaiting configuration...', 'info');
  }
}

import { Injectable, signal, WritableSignal } from '@angular/core';

export interface TradingConfig {
  realKey: string;
  experimentalKey: string;
  legacyKey: string;
  masterKey: string;
  lotSize: number;
  leverage: number;
  telegramToken: string;
}

export interface LogEntry {
  timestamp: number;
  message: string;
  type: 'info' | 'success' | 'error';
}

@Injectable({
  providedIn: 'root'
})
export class TradingService {
  public readonly config: WritableSignal<TradingConfig> = signal<TradingConfig>({
    realKey: '',
    experimentalKey: '',
    legacyKey: '',
    masterKey: '',
    lotSize: 0.01,
    leverage: 100,
    telegramToken: ''
  });

  public readonly logs: WritableSignal<LogEntry[]> = signal<LogEntry[]>([]);

  /**
   * Updates trading configuration
   * @param partial Partial configuration object
   */
  public updateConfig(partial: Partial<TradingConfig>): void {
    this.config.update((current: TradingConfig) => ({ ...current, ...partial }));
  }

  /**
   * Adds log entry with O(1) complexity
   * @param message Log message
   * @param type Log severity type
   */
  public addLog(message: string, type: LogEntry['type'] = 'info'): void {
    const entry: LogEntry = { timestamp: Date.now(), message, type };
    this.logs.update((current: LogEntry[]) => {
      const updated = [...current, entry];
      return updated.length > 100 ? updated.slice(-100) : updated;
    });
  }

  /**
   * Adjusts lot size with bounds checking
   * @param delta Change amount
   */
  public adjustLotSize(delta: number): void {
    this.config.update((current: TradingConfig) => ({
      ...current,
      lotSize: Math.max(0.01, Math.min(100, current.lotSize + delta))
    }));
  }

  /**
   * Adjusts leverage with bounds checking
   * @param delta Change amount
   */
  public adjustLeverage(delta: number): void {
    this.config.update((current: TradingConfig) => ({
      ...current,
      leverage: Math.max(1, Math.min(1000, current.leverage + delta))
    }));
  }
}

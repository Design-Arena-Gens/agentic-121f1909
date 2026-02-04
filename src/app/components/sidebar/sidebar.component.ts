import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TradingService } from '../../services/trading.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  private readonly tradingService = inject(TradingService);
  protected readonly config = this.tradingService.config;
  protected readonly showKeys: WritableSignal<boolean> = signal<boolean>(false);

  /**
   * Toggles key visibility
   */
  protected toggleKeyVisibility(): void {
    this.showKeys.update((current: boolean) => !current);
  }

  /**
   * Updates configuration field
   * @param field Configuration field name
   * @param value New value
   */
  protected updateField(field: keyof typeof this.config, value: string): void {
    this.tradingService.updateConfig({ [field]: value });
  }

  /**
   * Adjusts lot size
   * @param delta Change amount
   */
  protected adjustLot(delta: number): void {
    this.tradingService.adjustLotSize(delta);
  }

  /**
   * Adjusts leverage
   * @param delta Change amount
   */
  protected adjustLeverage(delta: number): void {
    this.tradingService.adjustLeverage(delta);
  }
}

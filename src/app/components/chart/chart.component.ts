import { Component, ElementRef, OnInit, OnDestroy, ViewChild, inject } from '@angular/core';
import { createChart, IChartApi, ISeriesApi, CandlestickData, Time } from 'lightweight-charts';
import { TradingService } from '../../services/trading.service';

@Component({
  selector: 'app-chart',
  standalone: true,
  template: `
    <div class="h-full bg-cyber-panel p-4">
      <div class="text-xs text-cyber-accent mb-2 font-semibold tracking-wider">LIVE CHART [M5]</div>
      <div #chartContainer class="w-full h-[calc(100%-2rem)]"></div>
    </div>
  `
})
export class ChartComponent implements OnInit, OnDestroy {
  @ViewChild('chartContainer', { static: true }) private chartContainer!: ElementRef<HTMLDivElement>;
  private chart: IChartApi | null = null;
  private series: ISeriesApi<'Candlestick'> | null = null;
  private intervalId: number | null = null;
  private readonly tradingService = inject(TradingService);

  /**
   * Initializes chart on component mount
   */
  public ngOnInit(): void {
    this.initChart();
    this.startDataFeed();
  }

  /**
   * Cleans up resources on component destroy
   */
  public ngOnDestroy(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
    }
    this.chart?.remove();
  }

  /**
   * Initializes lightweight chart with dark theme
   */
  private initChart(): void {
    this.chart = createChart(this.chartContainer.nativeElement, {
      layout: { background: { color: '#131825' }, textColor: '#00f0ff' },
      grid: { vertLines: { color: '#1a2332' }, horzLines: { color: '#1a2332' } },
      width: this.chartContainer.nativeElement.clientWidth,
      height: this.chartContainer.nativeElement.clientHeight
    });

    this.series = this.chart.addCandlestickSeries({
      upColor: '#00ff88',
      downColor: '#ff0055',
      borderVisible: false,
      wickUpColor: '#00ff88',
      wickDownColor: '#ff0055'
    });

    this.generateInitialData();
  }

  private currentPrice = 50000;
  private currentTime = Math.floor(Date.now() / 1000);

  /**
   * Generates initial candlestick data
   */
  private generateInitialData(): void {
    const data: CandlestickData<Time>[] = [];
    let time = this.currentTime - 21600;
    let price = this.currentPrice;

    for (let i = 0; i < 72; i++) {
      const change = (Math.random() - 0.5) * 200;
      const open = price;
      const close = price + change;
      const high = Math.max(open, close) + Math.random() * 100;
      const low = Math.min(open, close) - Math.random() * 100;

      data.push({ time: time as Time, open, high, low, close });
      time += 300;
      price = close;
    }

    this.currentPrice = price;
    this.currentTime = time;
    this.series?.setData(data);
  }

  /**
   * Starts simulated real-time data feed
   */
  private startDataFeed(): void {
    this.intervalId = window.setInterval(() => {
      const change = (Math.random() - 0.5) * 150;
      const close = this.currentPrice + change;
      const open = this.currentPrice;
      this.currentTime += 300;

      const newBar: CandlestickData<Time> = {
        time: this.currentTime as Time,
        open,
        high: Math.max(open, close) + Math.random() * 80,
        low: Math.min(open, close) - Math.random() * 80,
        close
      };

      this.series?.update(newBar);
      this.currentPrice = close;
      this.tradingService.addLog(`Price update: ${close.toFixed(2)}`, 'info');
    }, 3000);
  }
}

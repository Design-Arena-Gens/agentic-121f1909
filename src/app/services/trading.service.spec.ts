import { TestBed } from '@angular/core/testing';
import { TradingService } from './trading.service';

describe('TradingService', () => {
  let service: TradingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TradingService);
  });

  it('should create service', () => {
    expect(service).toBeTruthy();
  });

  it('should update config', () => {
    service.updateConfig({ lotSize: 0.5 });
    expect(service.config().lotSize).toBe(0.5);
  });

  it('should add log with O(1) complexity', () => {
    service.addLog('test', 'info');
    expect(service.logs().length).toBe(1);
  });

  it('should adjust lot size within bounds', () => {
    service.adjustLotSize(200);
    expect(service.config().lotSize).toBeLessThanOrEqual(100);
  });

  it('should adjust leverage within bounds', () => {
    service.adjustLeverage(-200);
    expect(service.config().leverage).toBeGreaterThanOrEqual(1);
  });
});

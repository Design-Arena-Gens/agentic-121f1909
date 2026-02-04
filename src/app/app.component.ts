import { Component } from '@angular/core';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ChartComponent } from './components/chart/chart.component';
import { LogComponent } from './components/log/log.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarComponent, ChartComponent, LogComponent],
  template: `
    <div class="h-screen flex bg-cyber-dark">
      <app-sidebar class="w-80 border-r border-cyber-border" />
      <div class="flex-1 flex flex-col">
        <app-chart class="flex-1 border-b border-cyber-border" />
        <app-log class="h-64" />
      </div>
    </div>
  `
})
export class AppComponent {}

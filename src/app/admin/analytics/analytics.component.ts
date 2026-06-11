import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnalyticsComponent {
  stats = [
    { label: 'Total Orders', value: '805' },
    { label: 'Total Revenue', value: '$24,300' },
    { label: 'Avg Order Value', value: '$30.18' },
    { label: 'Products', value: '100' },
  ];
}
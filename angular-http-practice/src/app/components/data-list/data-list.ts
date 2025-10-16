import { Component, OnInit } from '@angular/core';
import { Data } from '../../services/data';

@Component({
  selector: 'app-data-list',
  imports: [],
  templateUrl: './data-list.html',
  styleUrl: './data-list.css'
})
export class DataList implements OnInit {
  data: any[] = [];
  loading = true;
  error = '';

  constructor(private dataService: Data) {}

  ngOnInit(): void {
    this.dataService.getData().subscribe({
      next: (response) => {
        this.data = response;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Помилка завантаження даних';
        this.loading = false;
      }
    });
  }
}

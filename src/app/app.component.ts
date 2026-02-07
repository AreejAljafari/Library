import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './header/header.component'; 
import { UiService } from './ui.service'; // استيراد الخدمة
@Component({
  selector: 'app-root',
  standalone: true,
  // تأكد أن هذه المصفوفة تحتوي على المكونات الثلاثة لحل خطأ NG8001
  imports: [CommonModule, RouterModule, HeaderComponent], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  isReadingMode: boolean = false;

  constructor(private uiService: UiService) {}

  ngOnInit() {
    // الاستماع لأي تغيير في وضع القراءة
    this.uiService.isReadingMode$.subscribe(status => {
      this.isReadingMode = status;
    });
  }
}
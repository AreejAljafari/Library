import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; // ضروري لعمل *ngIf في القالب
import { RouterModule } from '@angular/router'; // لضمان عمل الروابط والأيقونات في الصفحة الرئيسية

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  /**
   * تعريف هذا المتغير يحل خطأ "Property isHidden does not exist".
   * يتم التحكم بقيمته من خلال AppComponent عند فتح القارئ.
   */
  @Input() isHidden: boolean = false; 

  constructor() {}
}
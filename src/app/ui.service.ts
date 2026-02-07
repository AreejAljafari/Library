import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UiService {
  // الحالة الافتراضية هي false (الهيدر يظهر)
  private isReadingMode = new BehaviorSubject<boolean>(false);
  isReadingMode$ = this.isReadingMode.asObservable();

  toggleHeader(hide: boolean) {
    this.isReadingMode.next(hide);
  }
}
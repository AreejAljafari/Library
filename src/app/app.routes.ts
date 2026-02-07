import { Routes } from '@angular/router';
// استورد كل مكون من ملفه الصحيح
import { TripComponent } from './trip/trip.component'; 
import { LibraryComponent } from './library/library.component';
import { LessonsComponent } from './lessons/lessons.component';
import { MissionsComponent } from './missions/missions.component';
import { ProfileComponent } from './profile/profile.component';
import { ExamComponent } from './exam/exam.component';

export const routes: Routes = [
  { path: 'trip', component: TripComponent }, // الرحلة
  { path: 'library', component: LibraryComponent }, // المكتبة
  { path: 'lessons', component: LessonsComponent }, // الدروس
  { path: 'exam', component: ExamComponent }, // الدروس
  { path: 'profile', component: ProfileComponent }, // الدروس
  { path: 'missions', component: MissionsComponent }, // الدروس
  { path: '', redirectTo: '/library', pathMatch: 'full' } // الصفحة الافتراضية
];
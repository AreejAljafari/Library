import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  // بيانات الطلاب (تخيل أنها قادمة من قاعدة بيانات المعلم)
  allStudents = signal([
    { id: 1, name: 'أحمد', points: 95, grade: 5, section: 'أ' },
    { id: 2, name: 'سارة', points: 98, grade: 5, section: 'أ' },
    { id: 3, name: 'محمد', points: 90, grade: 5, section: 'ب' },
    { id: 4, name: 'ليلى', points: 92, grade: 5, section: 'أ' },
  ]);

  // الطالب الحالي (الذي يشاهد الصفحة الآن)
  currentStudent = signal({ id: 1, name: 'أحمد', points: 95, grade: 5, section: 'أ' });

  // حساب الترتيب في الشعبة تلقائياً
  rankInSection = computed(() => {
    const me = this.currentStudent();
    const list = this.allStudents()
      .filter(s => s.grade === me.grade && s.section === me.section)
      .sort((a, b) => b.points - a.points);
    return list.findIndex(s => s.id === me.id) + 1;
  });

  // حساب الترتيب على مستوى الصف بالكامل
  rankInGrade = computed(() => {
    const me = this.currentStudent();
    const list = this.allStudents()
      .filter(s => s.grade === me.grade)
      .sort((a, b) => b.points - a.points);
    return list.findIndex(s => s.id === me.id) + 1;
  });

  // قائمة الزملاء في نفس الشعبة مرتبة للأعلى
// لجلب جميع الطلاب من كل الشعب وترتيبهم حسب النقاط
classmates = computed(() => {
  return [...this.allStudents()]
    .sort((a, b) => b.points - a.points); 
});
}
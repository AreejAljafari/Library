import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReaderComponent } from '../reader/reader.component';

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [CommonModule, ReaderComponent],
  templateUrl: './library.component.html',
  styleUrls: ['./library.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LibraryComponent {
  isReadingMode = false;
  isModalOpen = false; // التحكم في ظهور modal - popup 
  selectedBook: any = null;

//Index Signature
  wordMeanings: { [key: string]: string } = {
    'ضَفَّةِ': 'جانب النهر أو حافته.',
    'يَتَأَمَّلُ': 'ينظر بدقة وتفكير عميق.',
    'هِوايَتَهُ': 'العمل المحبب الذي يمارسه الشخص في وقت فراغه', 
         'رِفاقِهِ': 'أصحابه أو أصدقائه', 
    'تُحَدِّقُ': 'فتحت عينيها بقوة ونظرت بتركيز.',
    'الماسة': 'حجر كريم غالي الثمن ولامع جداً.',
    'النفايات': 'الأشياء التي لم نعد بحاجة إليها.',
    'الزهري': 'لون وردي جميل.'
  };

  books = [
    { 
      title: 'الوجه والقناع', image: 'assets/book1.png',
      difficultWords: ['ضَفَّةِ', 'يَتَأَمَّلُ','هِوايَتَهُ', '.رِفاقِهِ' ,'تُحَدِّقُ'], // array of string 
      bookInfo: { title: 'الوَجْهُ والقِناعُ', author: 'د. محمد الدرويش', artist: 'بنان حمّص' },// nested ob
      textContent:'جَلَسَ "جَميلٌ" عِنْدَ ضَفَّةِ النَّهْرِ، وَراحَ يَتَأَمَّلُ صورَةَ وَجْهِهِ عَلَى صَفْحَةِ الماءِ. في الماضي، لَمْ يَتَأَمَّلْ "جَميلٌ" وَجْهَهُ في هَذا المَكانِ. كانَ يُمارِسُ هِوايَتَهُ المُفَضَّلَةَ، صَيْدَ الأَسْماكِ مَعَ رِفاقِهِ. كانَتْ عُيونُهُمْ تُحَدِّقُ فيهِ إعجاباً بِمَهاراتِهِ المُتَعَدِّدَةِ. فَهُوَ طالِبٌ مُتَفَوِّقٌ في دِراسَتِهِ، وَهُوَ مِنْ أَهَمِّ أَعْضاءِ فَريقِ كُرَةِ القَدَمِ في المَدْرَسَةِ، وَهُوَ عُضْوٌ في فَريقِ المَدْرَسَةِ العِلْمِيِّ الَّذي يُنافِسُ دائِماً عَلَى المَرْتَبَةِ الأُولى بَيْنَ مَدارِسِ البَلَدِ. وَأَهَمُّ ما يُمَيِّزُ "جَميلٌ" بِحَسَبِ رَأْيِ رِفاقِهِ. دَماثَةُ أَخْلاقِهِ وَالمَحَبَّةُ الَّتي يُكِنُّها الجَميعُ لَهُ.'
    },
    { 
      title: 'الماسة المفقودة', image: 'assets/book2.png',
      difficultWords: ['الماسة'],
      bookInfo: { title: 'الماسة المفقودة', author: 'مؤلف 2', artist: 'رسام 2' },
      textContent: 'بَحَثَ الجَميعُ عَنِ الماسة المفقودة في كُلِّ مَكانٍ ولَمْ يَجِدوا لَها أثراً'
    },
    { 
      title: 'لغز النفايات', image: 'assets/book3.png',
      difficultWords: ['النفايات'],
      bookInfo: { title: 'لغز النفايات', author: 'مؤلف 3', artist: 'رسام 3' },
      textContent: 'كانَتْ سَلَّةُ النفايات تَمْتَلِئُ بِسُرْعَةٍ غَريبَةٍ مِمّا جَعَلَ سارَة تَبْحَثُ عَنِ السَّبَبِ'
    },
    { 
      title: 'قصر الجبال الزهري', image: 'assets/book4.png',
      difficultWords: ['الزهري'],
      bookInfo: { title: 'قصر الجبال الزهري', author: 'مؤلف 4', artist: 'رسام 4' },
      textContent: 'فَوْقَ قِمَّةِ الجَبَلِ يَقَعُ قصر الجبال الزهري العَظيمُ الَّذي يَسْكُنُهُ مَلِكٌ طَيِّبٌ'
    }
  ];

  openBookDetails(book: any) {
    this.selectedBook = book;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

startReading(book?: any) {
    const targetBook = book || this.selectedBook;
    if (targetBook) {
      const allWords = targetBook.textContent.split(' ');
      const storyPages: string[][] = [];

      // تقسيم النص كاملاً إلى مجموعات، كل مجموعة 15 كلمة
      for (let i = 0; i < allWords.length; i += 15) {
        storyPages.push(allWords.slice(i, i + 15));
      }

      this.selectedBook = {
        ...targetBook, // Spread Operator
        // الصفحة 0: فارغة، الصفحة 1: مصفوفة فارغة (للصورة)، ثم صفحات القصة
        pages: [[], [], ...storyPages],
        wordMeanings: this.wordMeanings
      };
      this.isReadingMode = true;
      this.isModalOpen = false;
    }
  }

  exitReader() {
    this.isReadingMode = false;
  }
}
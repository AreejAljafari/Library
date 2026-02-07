import {
  Component,
  Input,
  Output,
  EventEmitter,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-reader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reader.component.html',
  styleUrls: ['./reader.component.css']
})
export class ReaderComponent {
  @Input() bookData: any;
  @Output() closeReader = new EventEmitter<void>();

  currentPageIndex: number = 0;

  selectedWord: string | null = null;
  meaningToShow: string | null = null;
  popupStyle: any = {};

  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: any) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  /* =======================
     Book Helpers
  ======================= */

  get totalPages(): number {
    return this.bookData?.pages?.length || 0;
  }

  get leftPageIndex(): number {
    return this.currentPageIndex;
  }

  get rightPageIndex(): number {
    return this.currentPageIndex + 1;
  }

  get leftWords(): string[] {
    return this.bookData?.pages?.[this.leftPageIndex] || [];
  }

  get rightWords(): string[] {
    return this.bookData?.pages?.[this.rightPageIndex] || [];
  }

  /* =======================
     Navigation (2 pages)
  ======================= */

  nextPage() {
    if (this.currentPageIndex < this.totalPages - 2) {
      this.currentPageIndex += 2;
      this.clearSelection();
    }
  }

  prevPage() {
    if (this.currentPageIndex > 0) {
      this.currentPageIndex -= 2;
      this.clearSelection();
    }
  }

  /* =======================
     Word Interaction
  ======================= */

  handleWordAction(word: string, event: MouseEvent) {
    this.selectedWord = word;
    const clean = this.cleanWord(word);

    this.meaningToShow =
      this.bookData?.wordMeanings?.[word] ||
      this.bookData?.wordMeanings?.[clean] ||
      null;

    if (this.meaningToShow) {
      const rect = (event.target as HTMLElement).getBoundingClientRect();
      this.popupStyle = {
        top: `${rect.top - 15}px`,
        left: `${rect.left + rect.width / 2}px`,
        position: 'fixed',
        transform: 'translate(-50%, -100%)'
      };
    }
  }

  speakSelectedWord() {
    if (!this.selectedWord || !this.isBrowser) return;
    if (!this.isHard(this.selectedWord)) return;

    const clean = this.cleanWord(this.selectedWord);

    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(clean);
    speech.lang = 'ar-SA';
    window.speechSynthesis.speak(speech);
  }

  /* =======================
     Utilities
  ======================= */

  clearSelection() {
    this.selectedWord = null;
    this.meaningToShow = null;
  }

  cleanWord(word: string): string {
    return word.replace(/[ًٌٍَُِّْ.,!؟" "]/g, '').trim();
  }

  isHard(word: string): boolean {
    const clean = this.cleanWord(word);
    return (
      this.bookData?.difficultWords?.includes(word) ||
      this.bookData?.difficultWords?.includes(clean)
    );
  }
}

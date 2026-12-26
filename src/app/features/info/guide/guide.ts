import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  COLOR_PRINCIPLES,
  FAQS,
  MOOD_TAGS,
} from '../../../core/config/site-info';

@Component({
  selector: 'app-guide',
  imports: [RouterLink],
  templateUrl: './guide.html',
})
export class Guide {
  principles = COLOR_PRINCIPLES;
  faqs = FAQS;
  tags = MOOD_TAGS;
  cssExample = `:root {
  --surface: #FFFEF9;
  --surface-alt: #F2ECFF;
  --ink: #151515;
  --primary: #3157EF;
  --accent: #FFB443;
}`;
}

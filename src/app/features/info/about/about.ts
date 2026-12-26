import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_FEATURES, SITE_INFO } from '../../../core/config/site-info';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
})
export class About {
  site = SITE_INFO;
  features = SITE_FEATURES;
  samplePalette = ['#3157EF', '#FFB443', '#ED94E5', '#F2ECFF', '#151515'];
}

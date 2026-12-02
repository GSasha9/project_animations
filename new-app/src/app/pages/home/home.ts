import { Component } from '@angular/core';
import { DessertTimeline } from '../../components/dessert-timeline/dessert-timeline';
import { Header } from '../../components/header/header';
import { Hero } from '../../components/hero/hero';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, Hero, DessertTimeline],
  templateUrl: './home.html',
})
export class HomeComponent {}

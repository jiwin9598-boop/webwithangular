import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Carousel } from '../carousel/carousel';
import { About } from '../about/about';

@Component({
  imports: [Navbar, Carousel, About],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}

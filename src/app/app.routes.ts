import { Routes } from '@angular/router';
import { About } from './about/about';
import { Carousel } from './carousel/carousel';
import { Product } from './product/product';
import { Singlepage } from './singlepage/singlepage';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path:"",component:Carousel},
    {path:'About',component:About},
    {path:'Product',component:Product},
    {path:'product/:id',component:Singlepage},
    {path:'contact',component:Contact}
];

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Api } from '../services';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
  imports: [RouterLink],
})
export class Product{
  cards: any[] = [];
    constructor(private apiService: Api, private cdr: ChangeDetectorRef){}

    ngOnInit() {
      this.apiService.getProducts().subscribe((res:any)=>{
        this.cards=res;
        this.cdr.detectChanges()
      })
      
    } 
    
}

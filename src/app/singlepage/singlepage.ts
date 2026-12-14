import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Api } from '../services';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-singlepage',
  styleUrl: './singlepage.css',
  templateUrl: './singlepage.html',
})
export class Singlepage implements OnInit {
  product : any;
  id :any;

 constructor(private apiService: Api, private cdr: ChangeDetectorRef,private ar:ActivatedRoute){}

ngOnInit(): void {
  this.id = this.ar.snapshot.params['id'];
  this.apiService.getProductId(this.id).subscribe((res:any)=>{
    this.product = res;
    this.cdr.detectChanges();
  });

}
}


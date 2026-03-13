import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  product: any[] = [];
  constructor(private api: Api,private cdr: ChangeDetectorRef ){}

  ngOnInit() {
    this.api.getProducts().subscribe((data: any) => {
      this.product=data;
      this.cdr.detectChanges()
  });
}
}

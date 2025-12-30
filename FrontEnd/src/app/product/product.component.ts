import { Component } from '@angular/core';
import { ProductService } from '../product.service';
import { FormsModule } from '@angular/forms';
// import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
  constructor(private ps:ProductService) {}
  products:any[] = []
  product = {
    productCode:'',
    productName:'',
    category:'',
    price:null
  }

  isEdit:Boolean = false;

submit(form: any) {
  if (form.invalid) return;

  if(this.isEdit){
    this.ps.updateProduct(this.product.productCode,this.product)
    .subscribe(()=>{
      this.isEdit= false
      this.loadProduct();
      form.resetForm();
      alert("Updated Successfully");
    })
  }
  else{

  this.ps.addProduct(this.product).subscribe(() => {
    this.loadProduct();
    form.resetForm();   // resets validation + inputs
  });

}
}

ngOnInit(){
  this.loadProduct();
}
loadProduct(){
  this.ps.getProducts().subscribe(data=>{
    this.products = data;
  })
}

 resetForm() {
    this.product = {
      productCode: '',
      productName: '',
      category: '',
      price: null
    }
    this.isEdit=false;
  };

deleteProduct(code: string) {
  const confirmation = confirm("Are your sure ?");
  if(confirmation){
    this.ps.deleteProduct(code)
      .subscribe(() => this.loadProduct());
  }
}

update(p:any){
  this.product = {...p}
  this.isEdit = true;
}

}

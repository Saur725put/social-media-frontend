import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserServiceService } from '../service/userFolder/user-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  userVal: any = {};
  getAllPost: any[] = [];
  newPost: any = {
    content: '',
  }
  constructor(private http: HttpClient, private _userDetailService: UserServiceService, private router: Router){}
  ngOnInit(){
   this.getPost();
   this.getUser();
  }

  goToHomePage() {
    this.router.navigateByUrl('dashboard/profile');
  }

  getPost() {
    this.http.get("http://localhost:3000/post").subscribe((res:any) => {
      this.getAllPost = res;
      this.getAllPost.reverse();
      console.log(this.getAllPost)
    })
  }

  addPost() {
    if (this.newPost.content != "") {
      this.http.post("http://localhost:3000/post", this.newPost, { withCredentials: true }).subscribe((res: any) => {
        this.getUser();
        this.newPost.content = '';
        this.getPost();
      })
    }
  }

  getUser() {
    this._userDetailService.getUserData().subscribe((res: any) => {
      this.userVal = res;
    })
  }

  selectedFile: File | null = null;
  uploadedImageUrl: string | null = null; 
  
  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onUpload(): void {
    if (this.selectedFile) {
      const formData = new FormData();
      formData.append('img', this.selectedFile, this.selectedFile.name);

      this.http.post<any>('http://localhost:3000/upload', formData, { withCredentials: true }).subscribe(
        (response) => {
          if (response.filename) {
            this.uploadedImageUrl = `http://localhost:3000/images/upload/${response.filename}`;
            console.log(this.uploadedImageUrl);
            this.getUser();
          }
        }
      );
    }
  }
}

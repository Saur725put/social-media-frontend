import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEdit, faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';
import { UserServiceService } from '../service/userFolder/user-service.service';

@Component({
  selector: 'app-profile',
  imports: [FormsModule, CommonModule, FontAwesomeModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  faEdit = faEdit; faPencil = faPencil; faTrash = faTrash;
  userVal: any = {};
  newPost: any = {
    content: '',
  }

  constructor(private http: HttpClient, private route: Router, private _userDetailService: UserServiceService) { }
  ngOnInit() {
    this.getUser();
  }
  getUser() {
    this._userDetailService.getUserData()
      .subscribe((res: any) => {
        this.userVal = res;
        this.userVal.reverse();
        console.log(this.userVal);
      });
  }

  addPost() {
    if (this.newPost.content != "") {
      this.http.post("http://localhost:3000/post", this.newPost, { withCredentials: true }).subscribe((res: any) => {
        this.getUser();
        this.newPost.content = '';
      })
    }
  }

  // logout() {
  //   this.http.get("http://localhost:3000/logout", { withCredentials: true })
  //     .subscribe((res: any) => {
  //       this.route.navigateByUrl('/login');
  //     }, error => {
  //       console.error("Logout error:", error);
  //     });
  // }

  selectedFile: File | null = null;
  uploadedImageUrl: string | null = null; // To store the URL of the uploaded image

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

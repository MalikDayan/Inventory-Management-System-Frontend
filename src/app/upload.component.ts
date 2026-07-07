import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar">
      <h2 class="brand">Image Upload</h2>
    </nav>

    <div class="container">
      <h2 class="title">Please upload the image</h2>

      <div class="upload-box">  
     
        <input
          type="file"
          accept="image/*"
          (change)="onFileSelected($event)"
          #fileInput
          style="display:none"
        />

        <!-- Clickable Area -->
        <div class="drop-area" (click)="fileInput.click()">
          <img *ngIf="previewUrl" [src]="previewUrl" class="preview-img" alt="Preview" />
          <div *ngIf="!previewUrl" class="placeholder">
            <p>Click karke image select karo</p>
            <small>JPG, PNG, GIF — Max 5MB</small>
          </div>
        </div>

        <!-- File Info -->
        <div *ngIf="selectedFile" class="file-info">
          <p>File: {{ selectedFile.name }}</p>
          <p>Size: {{ getFileSize(selectedFile.size) }}</p>
        </div>

        
        <button
          class="btn-upload"
          (click)="uploadImage()"
          [disabled]="!selectedFile || loading"
        >
          <span *ngIf="loading">Uploading...</span>
          <span *ngIf="!loading">Upload Image</span>
        </button>
      </div>

   
      <div *ngIf="errorMessage" class="error-box">{{ errorMessage }}</div>

    
      <div *ngIf="uploadedUrl" class="success-box">
        <p>Image is uploaded successfully</p>
        <p>URL: <a [href]="uploadedUrl" target="_blank">{{ uploadedUrl }}</a></p>
        <img [src]="uploadedUrl" class="uploaded-img" alt="Uploaded" />
      </div>
    </div>
  `,
  styles: [`
    .navbar { background: #0f1330; padding: 16px 30px; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .brand { color: #8b5cf6; margin: 0; font-size: 1.4rem; }
    :host { display: block; min-height: 100vh; background: #0a0e27; color: white; }
    .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
    .title { color: #8b5cf6; text-align: center; margin-bottom: 30px; }
    .upload-box { background: #141a3a; border-radius: 12px; padding: 30px; border: 1px solid rgba(139,92,246,0.3); }
    .drop-area { border: 2px dashed rgba(139,92,246,0.5); border-radius: 12px; padding: 40px; text-align: center; cursor: pointer; display: flex; align-items: center; justify-content: center; min-height: 200px; transition: all 0.3s; }
    .drop-area:hover { border-color: #8b5cf6; background: rgba(139,92,246,0.05); }
    .placeholder .icon { font-size: 3rem; margin-bottom: 12px; display: block; }
    .placeholder p { color: #94a3b8; margin: 8px 0; }
    .placeholder small { color: #64748b; font-size: 0.85rem; }
    .preview-img { max-width: 100%; max-height: 250px; border-radius: 8px; object-fit: contain; }
    .file-info { margin-top: 16px; padding: 12px; background: rgba(139,92,246,0.1); border-radius: 8px; font-size: 0.9rem; color: #94a3b8; }
    .btn-upload { width: 100%; margin-top: 20px; padding: 14px; background: #8b5cf6; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; font-weight: 600; }
    .btn-upload:hover:not(:disabled) { background: #7c3aed; }
    .btn-upload:disabled { opacity: 0.5; cursor: not-allowed; }
    .error-box { margin-top: 16px; background: rgba(239,68,68,0.15); border: 1px solid #ef4444; color: #fca5a5; padding: 12px; border-radius: 8px; }
    .success-box { margin-top: 16px; background: rgba(16,185,129,0.15); border: 1px solid #10b981; color: #6ee7b7; padding: 16px; border-radius: 8px; }
    .success-box a { color: #a78bfa; word-break: break-all; }
    .uploaded-img { width: 100%; max-height: 300px; object-fit: contain; border-radius: 8px; margin-top: 12px; }
  `]
})
export class UploadComponent {
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  uploadedUrl: string | null = null;
  loading = false;
  errorMessage = '';

  apiUrl = 'https://localhost:7078/api/Upload';

  constructor(private http: HttpClient) {}

  
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedFile = file;
    this.uploadedUrl = null;
    this.errorMessage = '';

    const reader = new FileReader();
    reader.onload = () => this.previewUrl = reader.result as string;
    reader.readAsDataURL(file);
  }

  
  uploadImage() {
    if (!this.selectedFile) return;

    this.loading = true;
    this.errorMessage = '';

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    const token = localStorage.getItem('token');
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;

    this.http.post<any>(this.apiUrl, formData, { headers, responseType: 'json' }).subscribe({
      next: (response) => {
        this.loading = false;
        this.uploadedUrl = response.data.fileUrl;
        this.selectedFile = null;
        this.previewUrl = null;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Upload failed. Please try again.';
      }
    });
  }

 
  getFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
}
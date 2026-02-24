import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cloudinary {
  // name de Cloudinary
  private cloudName = 'dus5wg8cc'; 
  private uploadPreset = 'angular-imagenes'; // El nombre del preset 

  constructor(private http: HttpClient) {}

  subirImagen(file: File): Observable<any> {
    const data = new FormData();
    data.append('file', file);
    data.append('upload_preset', this.uploadPreset);
    data.append('cloud_name', this.cloudName);

    // Hacemos la petición POST a la API de Cloudinary
    return this.http.post(`https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`, data);
  }
}
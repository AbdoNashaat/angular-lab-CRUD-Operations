import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZWUzZmMxMmE1MGU5NzI2YzNjMGQ1NyIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzYwNzM3NTQ5LCJleHAiOjE3NjA3NDExNDksImp0aSI6IjRjOUdHcmFjX0dMZWVFME5VLURmTSJ9.hVMkakNomM_At4CxPdvAGc9z46GT954ICJ3q53aaNks"; 
    if (token) {
      const cloned = req.clone({
        headers: req.headers.set('Authorization', `Bearer ${token}`)
      });
      return next.handle(cloned);
    }
    return next.handle(req);
  }
}
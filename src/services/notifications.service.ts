import { Injectable } from '@angular/core';
import { NotifyX } from 'notifyx';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  success(message: string): void {
    NotifyX.show({
      type: 'success',
      position: 'top-right',
      duration: 3000,
      dismissible: true,
      message,
    });
  }

  error(message: string): void {
    NotifyX.show({
      type: 'error',
      position: 'top-right',
      duration: 3000,
      dismissible: true,
      message,
    });
  }
}

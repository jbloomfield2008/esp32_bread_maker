import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IStatus } from './istatus';
import { StartRequest } from './istart-request';

@Injectable({
  providedIn: 'root',
})
export class StatusService {
  constructor(private http: HttpClient) {}

  getStatus(): Observable<IStatus> {
    return this.http.get<IStatus>('ui/status');
  }

  start(request: StartRequest): Observable<any> {
    return this.http.post('ui/start', request);
  }

  pause(): Observable<any> {
    return this.http.get('ui/pause');
  }

  stop(): Observable<any> {
    return this.http.get('ui/stop');
  }

  reload(): Observable<any> {
    return this.http.get('ui/reset');
  }

  programs(): Observable<string[]> {
    return this.http.get<string[]>('ui/programs');
  }

  setProgram(program: string): Observable<any> {
    return this.http.post('ui/program', program);
  }
}

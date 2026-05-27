import { Component, OnDestroy, OnInit } from '@angular/core';
import { StatusService } from './status.service';
import { IStatus } from './istatus';
import { PrimeNGConfig } from 'primeng/api';
import { StartRequest } from './istart-request';

interface Program {
  name: string;
}

/** Human-readable labels for the breadmaker's numeric state codes. */
const STATE_LABELS: Record<number, string> = {
  [-1]: 'Idle',
  0: 'Pre-mix',
  1: 'Mix 1',
  2: 'Rest 1',
  3: 'Mix 2',
  4: 'Rest 2',
  5: 'Bake',
  6: 'Done',
};

const STATUS_POLL_INTERVAL_MS = 1000;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.less'],
})
export class AppComponent implements OnInit, OnDestroy {
  status: IStatus | undefined = undefined;
  stateLabel: string = '';
  value: number = 50;
  programs: Program[] = [];
  selectedProgram: Program | undefined = undefined;
  targetTime: Date = new Date();
  delayed: boolean = false;

  private pollHandle: ReturnType<typeof setInterval> | undefined;

  constructor(
    private primengConfig: PrimeNGConfig,
    private statusSvc: StatusService
  ) {
    this.primengConfig.ripple = true;
  }

  ngOnInit(): void {
    this.statusSvc.programs().subscribe((result) => {
      this.programs = result.map((name) => ({ name }));
    });

    this.pollHandle = setInterval(
      () => this.updateStatus(),
      STATUS_POLL_INTERVAL_MS
    );
  }

  ngOnDestroy(): void {
    if (this.pollHandle !== undefined) {
      clearInterval(this.pollHandle);
    }
  }

  start(): void {
    if (this.selectedProgram) {
      const request: StartRequest = {
        program: this.selectedProgram.name,
        delayed: this.delayed,
        targetTime: this.targetTime,
      };
      this.statusSvc.start(request).subscribe();
    }
  }

  pause(): void {
    this.statusSvc.pause().subscribe();
  }

  stop(): void {
    this.statusSvc.stop().subscribe();
  }

  reload(): void {
    this.statusSvc.reload().subscribe();
  }

  onSelect(): void {
    if (this.selectedProgram) {
      this.statusSvc.setProgram(this.selectedProgram.name).subscribe();
    }
  }

  private updateStatus(): void {
    this.statusSvc.getStatus().subscribe((result) => {
      this.status = result;
      this.stateLabel = this.convertStatus(result.currentState);
      this.value =
        (result.totalTime / (result.totalTime + result.totalRemaining)) * 100;
      if (!this.selectedProgram) {
        this.selectedProgram = { name: this.status.programName };
      }
    });
  }

  private convertStatus(state: number): string {
    return STATE_LABELS[state] ?? 'unknown';
  }
}

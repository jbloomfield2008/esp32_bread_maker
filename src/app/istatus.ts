export interface IStatus {
  programName: string;
  currentState: number;
  heat: number;
  moto: number;
  setPoint: number;
  startTime: number;
  stateTime: number;
  temp: number;
  totalRemaining: number;
  totalTime: number;
  dutyCycle: number;
  running: boolean;
}

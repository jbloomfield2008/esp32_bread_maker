export interface StartRequest {
  program: string;
  delayed: boolean;
  targetTime?: Date;
}

export interface TargetDto {
  name: string;
  url: string;
  fileName: string;
  checkType: 'http' | 'ping';
  category: string[];
  disabled: boolean;
}

export interface StatsDto {
  timestamp: number;
  status: number;
  latency: number;
}

export interface ResponseDto {
  target: TargetDto;
  stats: StatsDto[];
}

export interface ApiResponse<T> {
  status: string;
  data?: T;
  message?: string;
  apiExecutionMs?: number;
  databaseExecutionMs?: number | null;
}

export interface GenerateRequest {
  question: string;
}

export interface ExecuteRequest {
  sql: string;
   bypassValidation?: boolean;
}

export interface CombinedRequest {
  question: string;
  bypassValidation?: boolean;
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse, CombinedRequest, ExecuteRequest, GenerateRequest } from '../models/api.models';

@Injectable({
  providedIn: 'root',
})
export class Queryservice {
  private base = "https://localhost:7241/api/Query";

  constructor(private http: HttpClient) {}

  testAI(question: string) {
    const payload: GenerateRequest = { question };
    return this.http.post<ApiResponse<string>>(`${this.base}/test`, payload);
  }

  generateSql(question: string) {
    const payload: GenerateRequest = { question };
    return this.http.post<ApiResponse<string>>(`${this.base}/generate-query`, payload);
  }

  executeSql(sql: string, bypass = false) {
    const payload: ExecuteRequest = { sql, bypassValidation:bypass };
    // your backend returns ApiResponse<object> with data containing { results }
    return this.http.post<ApiResponse<any>>(`${this.base}/execute-query`, payload);
  }

  generateAndExecute(question: string, bypass = false) {
    const payload: CombinedRequest = { question, bypassValidation: bypass };
    return this.http.post<ApiResponse<any>>(`${this.base}/generateAndExecuteQuery`, payload);
  }
}

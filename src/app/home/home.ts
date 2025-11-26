import { Component } from '@angular/core';
import { Queryservice } from '../services/queryservice';
import { HttpClientModule } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
 question = '';
  rawSql = '';
  results: any[] = [];
  resultColumns: string[] = [];
  loading = false;
  message = '';
  apiTimeMs: number | null = null;
  dbTimeMs: number | null = null;
  bypassValidation = false;

  constructor(private svc: Queryservice) {}

  clearAll() {
    this.question = '';
    this.rawSql = '';
    this.results = [];
    this.resultColumns = [];
    this.message = '';
    this.apiTimeMs = null;
    this.dbTimeMs = null;
  }

  testAi() {
    this.loading = true;
    this.message = '';
    this.svc.testAI(this.question || 'Hello from UI test').subscribe({
      next: (res) => { this.loading = false; this.message = res.data ?? 'No response'; this.apiTimeMs = res.apiExecutionMs ?? null; },
      error: (err) => { this.loading = false; this.message = this.extractError(err); }
    });
  }

  generateSql() {
    this.loading = true;
    this.rawSql = '';
    this.message = '';
    this.svc.generateSql(this.question).subscribe({
      next: (res) => { this.loading = false; this.rawSql = res.data ?? ''; this.apiTimeMs = res.apiExecutionMs ?? null; },
      error: (err) => { this.loading = false; this.message = this.extractError(err); }
    });
  }

  executeSql() {
    if (!this.rawSql) { this.message = 'No SQL to execute. Generate or paste SQL first.'; return; }
    this.loading = true;
    this.results = []; this.resultColumns = []; this.message = '';
    this.svc.executeSql(this.rawSql,this.bypassValidation).subscribe({
      next: (res) => {
        this.loading = false;
        const data = (res.data as any);
        const rows = data?.results ?? [];
        this.results = rows;
        this.resultColumns = rows.length ? Object.keys(rows[0]) : [];
        this.apiTimeMs = res.apiExecutionMs ?? null;
        this.dbTimeMs = res.databaseExecutionMs ?? null;
        if (!rows.length) this.message = 'No rows returned.';
      },
      error: (err) => { this.loading = false; this.message = this.extractError(err); }
    });
  }

  generateAndExecute() {
    if (!this.question) { this.message = 'Please enter a question.'; return; }
    this.loading = true;
    this.loading = true;
    this.results = []; this.resultColumns = []; this.rawSql = ''; this.message = '';
    this.svc.generateAndExecute(this.question, this.bypassValidation).subscribe({
      next: (res) => {
        this.loading = false;
        const d = res.data as any;
        this.rawSql = d?.generatedSql ?? '';
        const rows = d?.results ?? [];
        this.results = rows;
        this.resultColumns = rows.length ? Object.keys(rows[0]) : [];
        this.apiTimeMs = res.apiExecutionMs ?? null;
        this.dbTimeMs = res.databaseExecutionMs ?? null;
        if (!rows.length) this.message = 'No rows returned.';
      },
      error: (err) => { this.loading = false; this.message = this.extractError(err);
        // console.log(this.message);
        const errorsql = err?.error?.data?.sql;
        // console.log(errorsql);
  if (errorsql) this.rawSql = errorsql;
       }
    });
  }

  downloadSql() {
    if (!this.rawSql) return;
    const blob = new Blob([this.rawSql], { type: 'text/sql' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'query.sql'; a.click();
    URL.revokeObjectURL(url);
  }

  private extractError(err: any) {
    try {
      if (err?.error?.message) return err.error.message;
      if (typeof err === 'string') return err;
      if (err?.message) return err.message;
      return JSON.stringify(err);
    } catch {
      return 'Unknown error';
    }
  }
}
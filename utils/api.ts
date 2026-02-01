import { APIRequestContext, expect } from "@playwright/test";

export class Api {
  constructor(
    private request: APIRequestContext,
    private baseUrl: string,
    private token?: string
  ) {}

  setToken(token: string) {
    this.token = token;
  }

  private headers(extra?: Record<string, string>) {
    return {
      ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
      ...extra,
    };
  }

  async get(path: string) {
    return this.request.get(`${this.baseUrl}${path}`, { headers: this.headers() });
  }

  async post(path: string, data?: any) {
    return this.request.post(`${this.baseUrl}${path}`, {
      headers: this.headers({ "Content-Type": "application/json" }),
      data,
    });
  }

  async put(path: string, data?: any) {
    return this.request.put(`${this.baseUrl}${path}`, {
      headers: this.headers({ "Content-Type": "application/json" }),
      data,
    });
  }

  async del(path: string) {
    return this.request.delete(`${this.baseUrl}${path}`, { headers: this.headers() });
  }

  async expectOk(res: any) {
    expect(res.ok(), `Expected OK but got ${res.status()}`).toBeTruthy();
  }
}

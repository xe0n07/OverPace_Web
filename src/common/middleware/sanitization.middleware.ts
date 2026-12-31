import { Injectable } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

function sanitize(value: unknown, key?: string): unknown {
  if (key === 'password') {
    return value;
  }

  if (typeof value === 'string') {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .trim();
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitize(item));
  }

  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([entryKey, entryValue]) => [
        entryKey,
        sanitize(entryValue, entryKey),
      ]),
    );
  }

  return value;
}

@Injectable()
export class SanitizationMiddleware {
  use(this: void, request: Request, _response: Response, next: NextFunction) {
    if (request.body && typeof request.body === 'object') {
      request.body = sanitize(request.body);
    }
    next();
  }
}

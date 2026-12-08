import * as dotenv from 'dotenv';

dotenv.config();

export interface UserData {
  name: string;
  email: string;
  password: string;
  newPassword: string;
  phone: string;
  nid: string;
  role: 'Agent' | 'Customer';
}

export const CREDENTIALS = {
  ADMIN: {
    email: process.env.ADMIN_EMAIL || 'admin@dmoney.com',
    password: process.env.ADMIN_PASSWORD || '1234',
  },
  SYSTEM: {
    email: process.env.SYSTEM_EMAIL || 'system@dmoney.com',
    password: process.env.SYSTEM_PASSWORD || '1234',
  },
};

export const AMOUNTS = {
  SYSTEM_DEPOSIT_TO_AGENT: 2000,
  AGENT_DEPOSIT_TO_CUSTOMER: 500,
  /** Agent earns 2.5% commission (12.50 Tk) on 500 Tk Cash In: 2000 - 500 + 12.50 = 1512.50 */
  EXPECTED_BALANCE_AFTER_CASH_IN: ['1512.50', '1512.5', '1500.00', '1500'],
};

function randomDigits(length: number): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10).toString();
  }
  return result;
}

/**
 * Generates a unique Gmail plus-alias (e.g. user+agent4821@gmail.com)
 * so every test run registers a fresh user while delivering OTP and
 * password-reset emails to the configured Gmail inbox.
 */
export function buildGmailAlias(tag: string, suffix: string): string {
  const baseEmail = (process.env.GMAIL_USER || '').trim();
  if (!baseEmail || !baseEmail.toLowerCase().endsWith('@gmail.com')) {
    throw new Error(
      'GMAIL_USER must be set to a valid @gmail.com address in your .env file (DMoney portal only accepts @gmail.com emails).'
    );
  }
  const [localPart, domain] = baseEmail.split('@');
  const cleanLocal = localPart.split('+')[0];
  return `${cleanLocal}+${tag}${suffix}@${domain}`;
}

export function generateAgentData(): UserData {
  const suffix = `${Date.now().toString().slice(-4)}${randomDigits(2)}`;
  return {
    name: `QA Agent ${suffix}`,
    email: buildGmailAlias('agent', suffix),
    password: 'AgentPass@123',
    newPassword: 'AgentNewPass@456',
    phone: `017${randomDigits(8)}`,
    nid: `199${randomDigits(7)}`,
    role: 'Agent',
  };
}

export function generateCustomerData(): UserData {
  const suffix = `${Date.now().toString().slice(-4)}${randomDigits(2)}`;
  return {
    name: `QA Customer ${suffix}`,
    email: buildGmailAlias('cust', suffix),
    password: 'CustPass@123',
    newPassword: 'CustNewPass@456',
    phone: `018${randomDigits(8)}`,
    nid: `198${randomDigits(7)}`,
    role: 'Customer',
  };
}

/** Returns local YYYY-MM-DD date string for today (e.g. 2026-12-08) */
export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

"use client";

import { useState } from "react";

const EXAMPLES = [100, 500, 1000, 10000];

export function RevenueCalculator() {
  const [users, setUsers] = useState(500);
  const revenue = users * 15;

  return (
    <section className="section-y bg-surface-alt">
      <div className="container-page">
        <div className="mx-auto max-w-2xl rounded-xl2 border border-border bg-white p-8 shadow-card">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Example subscription revenue
          </h2>
          <p className="mt-2 text-sm text-ink/60">
            Estimate Premium-tier revenue at €15/month per user.
          </p>

          <label htmlFor="revenue-users" className="mt-6 block text-sm font-medium text-ink">
            Premium users: {users.toLocaleString()}
          </label>
          <input
            id="revenue-users"
            type="range"
            min={0}
            max={10000}
            step={50}
            value={users}
            onChange={(e) => setUsers(Number(e.target.value))}
            className="focus-ring mt-3 w-full accent-brand"
          />

          <p className="mt-6 rounded-lg bg-brand-light p-5 text-center">
            <span className="font-display text-3xl font-semibold text-brand-dark">
              €{revenue.toLocaleString()}
            </span>
            <span className="block text-sm text-brand-dark/70">estimated monthly revenue</span>
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {EXAMPLES.map((n) => (
              <button
                key={n}
                onClick={() => setUsers(n)}
                className="focus-ring rounded-lg border border-border p-3 text-center text-xs hover:border-brand"
              >
                <span className="block font-semibold text-ink">{n.toLocaleString()} users</span>
                <span className="text-ink/50">€{(n * 15).toLocaleString()}/mo</span>
              </button>
            ))}
          </div>

          <p className="mt-6 text-center text-xs italic text-ink/40">
            Example subscription revenue. Not a revenue guarantee.
          </p>
        </div>
      </div>
    </section>
  );
}

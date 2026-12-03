import { os } from '@orpc/server'
import {
  AnalyticsCashflowResponseSchema,
  AnalyticsCashflowSearchRequestSchema,
  AnalyticsIncomeBreakdownResponseSchema,
  AnalyticsIncomeBreakdownSearchRequestSchema,
  AnalyticsIncomeSearchRequestSchema,
  AnalyticsIncomeSearchResponseSchema,
  AnalyticsSpendingBreakdownResponseSchema,
  AnalyticsSpendingBreakdownSearchRequestSchema,
  AnalyticsSpendingSearchRequestSchema,
  AnalyticsSpendingSearchResponseSchema,
  AnalyticsTotalWealthBreakdownResponseSchema,
  AnalyticsTotalWealthBreakdownSearchRequestSchema,
  AnalyticsTotalWealthSearchRequestSchema,
  AnalyticsTotalWealthSearchResponseSchema,
} from '../components'

export const postAnalyticsSpendingSearch = os
  .route({
    method: 'POST',
    path: '/analytics/spending/search',
    tags: ['Analytics'],
    summary: 'Search spending reports',
    description:
      'Get business spending as a time series over the requested period.\n\nThe results can be filtered. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Spending report for the requested period',
  })
  .input(AnalyticsSpendingSearchRequestSchema)
  .output(AnalyticsSpendingSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsSpendingBreakdownSearch = os
  .route({
    method: 'POST',
    path: '/analytics/spending/breakdown/search',
    tags: ['Analytics'],
    summary: 'Search spending breakdown reports',
    description:
      "Get business spending over the requested period grouped by a dimension of your choice: transaction type, merchant category, merchant country, merchant group, team member, currency, or spend program.\n\nTotals are in the business's base currency.\n\nThe results can be filtered and are paginated. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successDescription: 'Spending grouped by the requested dimension',
  })
  .input(AnalyticsSpendingBreakdownSearchRequestSchema)
  .output(AnalyticsSpendingBreakdownResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsIncomeSearch = os
  .route({
    method: 'POST',
    path: '/analytics/income/search',
    tags: ['Analytics'],
    summary: 'Search income reports',
    description:
      'Get business income as a time series over the requested period.\n\nThe results can be filtered. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Income report for the requested period',
  })
  .input(AnalyticsIncomeSearchRequestSchema)
  .output(AnalyticsIncomeSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsIncomeBreakdownSearch = os
  .route({
    method: 'POST',
    path: '/analytics/income/breakdown/search',
    tags: ['Analytics'],
    summary: 'Search income breakdown reports',
    description:
      "Get business income over the requested period grouped by transaction type or currency.\n\nTotals are converted to the business's base currency.\n\nThe results can be filtered and are paginated. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successDescription: 'Income grouped by the requested dimension',
  })
  .input(AnalyticsIncomeBreakdownSearchRequestSchema)
  .output(AnalyticsIncomeBreakdownResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsCashflowSearch = os
  .route({
    method: 'POST',
    path: '/analytics/cashflow/search',
    tags: ['Analytics'],
    summary: 'Search cashflow reports',
    description:
      'Get business cashflow over the requested period as income and spending time series, together with the period totals.\n\nThe results can be filtered by accounts.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Cashflow report for the requested period',
  })
  .input(AnalyticsCashflowSearchRequestSchema)
  .output(AnalyticsCashflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsTotalWealthSearch = os
  .route({
    method: 'POST',
    path: '/analytics/total-wealth/search',
    tags: ['Analytics'],
    summary: 'Search total wealth reports',
    description:
      'Get the total wealth of the business as a time series over the requested period.\n\nThe response always contains daily data points. Can be filtered by asset type.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Total wealth report for the requested period',
  })
  .input(AnalyticsTotalWealthSearchRequestSchema)
  .output(AnalyticsTotalWealthSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsTotalWealthBreakdownSearch = os
  .route({
    method: 'POST',
    path: '/analytics/total-wealth/breakdown/search',
    tags: ['Analytics'],
    summary: 'Search total wealth breakdown reports',
    description:
      'Get the total wealth of the business grouped by asset type (e.g. cash, savings deposits, savings money market funds, merchant, or crypto) or asset group (e.g. cash, treasury, or merchant).\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Total wealth grouped by the requested dimension',
  })
  .input(AnalyticsTotalWealthBreakdownSearchRequestSchema)
  .output(AnalyticsTotalWealthBreakdownResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

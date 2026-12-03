import { os } from '@orpc/server'
import {
  BetaCashAdvanceIncomeInsightsV1GetRequestSchema,
  BetaCashAdvanceIncomeInsightsV1GetResponseSchema,
  BetaEwaReportV1GetRequestSchema,
  BetaEwaReportV1GetResponseSchema,
  BetaIssuesV1GetRequestSchema,
  BetaIssuesV1GetResponseSchema,
  BetaIssuesV1ListRequestSchema,
  BetaIssuesV1ListResponseSchema,
  BetaIssuesV1MatchRequestSchema,
  BetaIssuesV1MatchResponseSchema,
  BetaIssuesV1SubscribeRequestSchema,
  BetaIssuesV1SubscribeResponseSchema,
  BetaIssuesV1UnsubscribeRequestSchema,
  BetaIssuesV1UnsubscribeResponseSchema,
  BetaPartnerCustomerV1CreateRequestSchema,
  BetaPartnerCustomerV1CreateResponseSchema,
  BetaPartnerCustomerV1EnableRequestSchema,
  BetaPartnerCustomerV1EnableResponseSchema,
  BetaPartnerCustomerV1GetRequestSchema,
  BetaPartnerCustomerV1GetResponseSchema,
  BetaPartnerCustomerV1UpdateRequestSchema,
  BetaPartnerCustomerV1UpdateResponseSchema,
  BetaWebhookEventsListRequestSchema,
  BetaWebhookEventsListResponseSchema,
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
  TransactionsUserInsightsGetRequestSchema,
  TransactionsUserInsightsGetResponseSchema,
} from '../components'

export const postBetaWebhookEventsList = os
  .route({
    method: 'POST',
    path: '/beta/webhook_events/list',
    tags: ['plaid'],
    summary: 'List webhook events',
    description:
      "`/beta/webhook_events/list` returns the webhooks Plaid sent to your account in the last 7 days, including webhooks that weren't delivered. Use it to recover webhooks your endpoint missed. Events are returned oldest first.\n\n`TRANSACTIONS` webhooks are not included. To recover Transactions updates, use [`/transactions/sync`](https://plaid.com/docs/api/products/transactions/#transactionssync).\n\nTo page through events, omit `cursor` on your first request, then pass the previous response's `next_cursor` on each later request. Store `next_cursor` even when `has_more` is `false`, so your next poll returns only newer events.\n\nFilters are optional. An event matches a filter if it matches any of the filter's values, and must match every filter you provide.\n\nEvents older than 7 days are not retained. If your cursor or `start_time` is older than that, the request fails with `WEBHOOK_EVENTS_CURSOR_EXPIRED` or `WEBHOOK_EVENTS_START_TIME_OUT_OF_RANGE`.\n\nThis endpoint is in beta and may change in backwards-incompatible ways. Send feedback to building@plaid.com.",
  })
  .input(BetaWebhookEventsListRequestSchema)
  .output(BetaWebhookEventsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaCreditV1BankEmploymentGet = os
  .route({
    method: 'POST',
    path: '/beta/credit/v1/bank_employment/get',
    tags: ['plaid'],
    summary: 'Retrieve information from the bank accounts used for employment verification',
    description:
      '`/beta/credit/v1/bank_employment/get` returns the employment report(s) derived from bank transaction data for a specified user.',
  })
  .input(CreditBankEmploymentGetRequestSchema)
  .output(CreditBankEmploymentGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaTransactionsRulesV1Create = os
  .route({
    method: 'POST',
    path: '/beta/transactions/rules/v1/create',
    tags: ['plaid'],
    summary: 'Create transaction category rule',
    description:
      "The `/beta/transactions/rules/v1/create` endpoint creates transaction categorization rules.\n\nRules will be applied on the Item's transactions returned in `/transactions/get` response.\n\nThe product is currently in beta. To request access, contact transactions-feedback@plaid.com.",
  })
  .input(TransactionsRulesCreateRequestSchema)
  .output(TransactionsRulesCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaTransactionsRulesV1List = os
  .route({
    method: 'POST',
    path: '/beta/transactions/rules/v1/list',
    tags: ['plaid'],
    summary: 'Return a list of rules created for the end user.',
    description:
      'The `/beta/transactions/rules/v1/list` returns a list of transaction rules created for the end user specified by `client_user_id`.',
  })
  .input(TransactionsRulesListRequestSchema)
  .output(TransactionsRulesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaTransactionsRulesV1Remove = os
  .route({
    method: 'POST',
    path: '/beta/transactions/rules/v1/remove',
    tags: ['plaid'],
    summary: 'Remove transaction rule',
    description:
      'The `/beta/transactions/rules/v1/remove` endpoint is used to remove a transaction rule.',
  })
  .input(TransactionsRulesRemoveRequestSchema)
  .output(TransactionsRulesRemoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaTransactionsUserInsightsV1Get = os
  .route({
    method: 'POST',
    path: '/beta/transactions/user_insights/v1/get',
    tags: ['plaid'],
    summary: 'Obtain user insights based on transactions sent through /transactions/enrich',
    description:
      'The `/beta/transactions/user_insights/v1/get` gets user insights for clients who have enriched data with `/transactions/enrich`.\n\nThe product is currently in beta.',
  })
  .input(TransactionsUserInsightsGetRequestSchema)
  .output(TransactionsUserInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaEwaReportV1Get = os
  .route({
    method: 'POST',
    path: '/beta/ewa_report/v1/get',
    tags: ['plaid'],
    summary: 'Get EWA Score Report',
    description:
      'The `/beta/ewa_report/v1/get` endpoint provides an Earned Wage Access (EWA) score that quantifies the delinquency risk associated with a given item. The score is derived from a combination of cashflow patterns and network-based behavioral features.\n\nThe response returns a list of EWA scores, where each score corresponds to a potential advance amount range. These scores estimate the likelihood of repayment for advances within that range.\n\nScore range: 1-99\n\nInterpretation: Higher scores indicate a greater likelihood of repayment.\n\nThis endpoint enables clients to assess repayment risk and make data-driven decisions when determining eligibility or limits for earned wage advances.',
  })
  .input(BetaEwaReportV1GetRequestSchema)
  .output(BetaEwaReportV1GetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaCashAdvanceIncomeInsightsV1Get = os
  .route({
    method: 'POST',
    path: '/beta/cash_advance/income_insights/v1/get',
    tags: ['plaid'],
    summary: 'Get Cash Advance income insights',
    description:
      "The `/beta/cash_advance/income_insights/v1/get` endpoint returns a user's top income streams across all of the user's active Items, ranked by historical net monthly income and capped at three, along with the next payment date and amount of the highest-ranked stream.\n\nOnly USD income streams are returned. If some, but not all, of the user's Items could not be evaluated, the response is based on the remaining Items.",
  })
  .input(BetaCashAdvanceIncomeInsightsV1GetRequestSchema)
  .output(BetaCashAdvanceIncomeInsightsV1GetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaIssuesV1Get = os
  .route({
    method: 'POST',
    path: '/beta/issues/v1/get',
    tags: ['plaid'],
    summary: 'Get an issue',
    description: 'Retrieve the latest public details for a specific institution issue.',
  })
  .input(BetaIssuesV1GetRequestSchema)
  .output(BetaIssuesV1GetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaIssuesV1List = os
  .route({
    method: 'POST',
    path: '/beta/issues/v1/list',
    tags: ['plaid'],
    summary: 'List institution issues',
    description: 'Retrieve high-severity issues for an institution.',
  })
  .input(BetaIssuesV1ListRequestSchema)
  .output(BetaIssuesV1ListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaIssuesV1Match = os
  .route({
    method: 'POST',
    path: '/beta/issues/v1/match',
    tags: ['plaid'],
    summary: 'Match an Item to issues',
    description: 'Match a Plaid identifier to institution issues that affect it.',
  })
  .input(BetaIssuesV1MatchRequestSchema)
  .output(BetaIssuesV1MatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaIssuesV1Subscribe = os
  .route({
    method: 'POST',
    path: '/beta/issues/v1/subscribe',
    tags: ['plaid'],
    summary: 'Subscribe to an issue',
    description:
      'Subscribe a webhook URL to resolution notifications for an institution issue. A client has a single subscription per issue, so subscribing again for the same issue overwrites the previously registered webhook URL.',
  })
  .input(BetaIssuesV1SubscribeRequestSchema)
  .output(BetaIssuesV1SubscribeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaIssuesV1Unsubscribe = os
  .route({
    method: 'POST',
    path: '/beta/issues/v1/unsubscribe',
    tags: ['plaid'],
    summary: 'Unsubscribe from an issue',
    description:
      "Remove the client's subscription to resolution notifications for an institution issue. This removes the client's single subscription for that issue, identified by the issue alone.",
  })
  .input(BetaIssuesV1UnsubscribeRequestSchema)
  .output(BetaIssuesV1UnsubscribeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaPartnerCustomerV1Create = os
  .route({
    method: 'POST',
    path: '/beta/partner/customer/v1/create',
    tags: ['plaid'],
    summary: 'Creates a new end customer for a Plaid reseller.',
    description:
      'The `/beta/partner/customer/v1/create` endpoint creates a new end customer record. You can provide as much information as you have available. If any required information is missing for the products you intend to use, it will be listed in the `requirements_due` field of the response.',
  })
  .input(BetaPartnerCustomerV1CreateRequestSchema)
  .output(BetaPartnerCustomerV1CreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaPartnerCustomerV1Get = os
  .route({
    method: 'POST',
    path: '/beta/partner/customer/v1/get',
    tags: ['plaid'],
    summary: "Retrieves the details of a Plaid reseller's end customer.",
    description:
      'The `/beta/partner/customer/v1/get` endpoint is used by reseller partners to retrieve data about a single end customer.',
  })
  .input(BetaPartnerCustomerV1GetRequestSchema)
  .output(BetaPartnerCustomerV1GetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaPartnerCustomerV1Update = os
  .route({
    method: 'POST',
    path: '/beta/partner/customer/v1/update',
    tags: ['plaid'],
    summary: 'Updates an existing end customer.',
    description:
      'The `/beta/partner/customer/v1/update` endpoint updates an existing end customer record.',
  })
  .input(BetaPartnerCustomerV1UpdateRequestSchema)
  .output(BetaPartnerCustomerV1UpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaPartnerCustomerV1Enable = os
  .route({
    method: 'POST',
    path: '/beta/partner/customer/v1/enable',
    tags: ['plaid'],
    summary: "Enables a Plaid reseller's end customer in the Production environment.",
    description:
      'The `/beta/partner/customer/v1/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.',
  })
  .input(BetaPartnerCustomerV1EnableRequestSchema)
  .output(BetaPartnerCustomerV1EnableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

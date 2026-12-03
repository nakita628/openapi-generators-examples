import { os } from '@orpc/server'
import {
  InvestmentsAuthGetRequestSchema,
  InvestmentsAuthGetResponseSchema,
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
  InvestmentsRefreshRequestSchema,
  InvestmentsRefreshResponseSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsTransactionsGetResponseSchema,
} from '../components'

export const postInvestmentsHoldingsGet = os
  .route({
    method: 'POST',
    path: '/investments/holdings/get',
    tags: ['plaid'],
    summary: 'Get Investment holdings',
    description:
      'The `/investments/holdings/get` endpoint allows developers to receive user-authorized stock position data for `investment`-type accounts.',
  })
  .input(InvestmentsHoldingsGetRequestSchema)
  .output(InvestmentsHoldingsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvestmentsTransactionsGet = os
  .route({
    method: 'POST',
    path: '/investments/transactions/get',
    tags: ['plaid'],
    summary: 'Get investment transactions',
    description:
      'The `/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for investment accounts.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.\n\nDue to the potentially large number of investment transactions associated with an Item, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.\n\nNote that Investments does not have a webhook to indicate when initial transaction data has loaded (unless you use the `async_update` option). Instead, if transactions data is not ready when `/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/investments/transactions/get` immediately after Link may take up to one to two minutes to return.\n\nData returned by the asynchronous investments extraction flow (when `async_update` is set to true) may not be immediately available to `/investments/transactions/get`. To be alerted when the data is ready to be fetched, listen for the `HISTORICAL_UPDATE` webhook. If no investments history is ready when `/investments/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.',
  })
  .input(InvestmentsTransactionsGetRequestSchema)
  .output(InvestmentsTransactionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvestmentsRefresh = os
  .route({
    method: 'POST',
    path: '/investments/refresh',
    tags: ['plaid'],
    summary: 'Refresh investment data',
    description:
      '`/investments/refresh` is an optional endpoint for users of the Investments product. It initiates an on-demand extraction to fetch the newest investment holdings and transactions for an Item. This on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Investments-enabled Item. If changes to investments are discovered after calling `/investments/refresh`, Plaid will fire webhooks: [`HOLDINGS: DEFAULT_UPDATE`](https://plaid.com/docs/api/products/investments/#holdings-default_update) if any new holdings are detected, and [`INVESTMENTS_TRANSACTIONS: DEFAULT_UPDATE`](https://plaid.com/docs/api/products/investments/#investments_transactions-default_update) if any new investment transactions are detected. This webhook will typically not fire in the Sandbox environment, due to the lack of dynamic investment transactions and holdings data. To test this webhook in Sandbox, call `/sandbox/item/fire_webhook`. Updated holdings and investment transactions can be fetched by calling `/investments/holdings/get` and `/investments/transactions/get`. Note that the `/investments/refresh` endpoint is not supported by all institutions. If called on an Item from an institution that does not support this functionality, it will return a `PRODUCTS_NOT_SUPPORTED` error.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/investments/refresh` is offered as an add-on to Investments and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
  })
  .input(InvestmentsRefreshRequestSchema)
  .output(InvestmentsRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvestmentsAuthGet = os
  .route({
    method: 'POST',
    path: '/investments/auth/get',
    tags: ['plaid'],
    summary: 'Get data needed to authorize an investments transfer',
    description:
      'The `/investments/auth/get` endpoint allows developers to receive user-authorized data to facilitate the transfer of holdings',
  })
  .input(InvestmentsAuthGetRequestSchema)
  .output(InvestmentsAuthGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

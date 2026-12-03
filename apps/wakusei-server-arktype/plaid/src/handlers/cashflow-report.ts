import { os } from '@orpc/server'
import {
  CashflowReportGetRequestSchema,
  CashflowReportGetResponseSchema,
  CashflowReportInsightsGetRequestSchema,
  CashflowReportInsightsGetResponseSchema,
  CashflowReportRefreshRequestSchema,
  CashflowReportRefreshResponseSchema,
  CashflowReportTransactionsGetRequestSchema,
  CashflowReportTransactionsGetResponseSchema,
} from '../components'

export const postCashflowReportRefresh = os
  .route({
    method: 'POST',
    path: '/cashflow_report/refresh',
    tags: ['plaid'],
    summary: 'Refresh transaction data in `cashflow_report`',
    description:
      '`/cashflow_report/refresh` is an endpoint that initiates an on-demand extraction to fetch the newest transactions for an Item (given an `item_id`). The Item must already have Cashflow Report added as a product in order to call `/cashflow_report/refresh`.\n\nAfter calling `/cashflow_report/refresh`, Plaid will fire a webhook `CASHFLOW_REPORT_READY` alerting clients that new transactions data can then be ingested via `/cashflow_report/get` or the webhook will contain an error code informing there was an error in refreshing transactions data.\n\nNote that the `/cashflow_report/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but up to 30 seconds or more). If you encounter errors, you may find it necessary to adjust your timeout period for requests.',
  })
  .input(CashflowReportRefreshRequestSchema)
  .output(CashflowReportRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCashflowReportGet = os
  .route({
    method: 'POST',
    path: '/cashflow_report/get',
    tags: ['plaid'],
    summary: 'Gets transaction data in `cashflow_report`',
    description:
      "The `/cashflow_report/get` endpoint retrieves transactions data associated with an Item. Transactions data is standardized across financial institutions.\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift. Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/cashflow_report/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\nDue to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `cursor` parameters in conjunction with the `has_more` response body field to fetch all available transactions.\nNote that data isn't likely to be immediately available to `/cashflow_report/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `cashflow_report`, or if it wasn't, upon the first call to `/cashflow_report/refresh`. To be alerted when transaction data is ready to be fetched, listen for the `CASHFLOW_REPORT_READY` webhook.",
  })
  .input(CashflowReportGetRequestSchema)
  .output(CashflowReportGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCashflowReportTransactionsGet = os
  .route({
    method: 'POST',
    path: '/cashflow_report/transactions/get',
    tags: ['plaid'],
    summary: 'Gets transaction data in `cashflow_report`',
    description:
      "The `/cashflow_report/transactions/get` endpoint retrieves transactions data associated with an Item. Transactions data is standardized across financial institutions.\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift. Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/cashflow_report/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\nDue to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `cursor` parameters in conjunction with the `has_more` response body field to fetch all available transactions.\nNote that data isn't likely to be immediately available to `/cashflow_report/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `cashflow_report`, or if it wasn't, upon the first call to `/cashflow_report/refresh`. To be alerted when transaction data is ready to be fetched, listen for the `CASHFLOW_REPORT_READY` webhook.",
  })
  .input(CashflowReportTransactionsGetRequestSchema)
  .output(CashflowReportTransactionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCashflowReportInsightsGet = os
  .route({
    method: 'POST',
    path: '/cashflow_report/insights/get',
    tags: ['plaid'],
    summary: 'Gets insights data in Cashflow Report',
    description:
      'The `/cashflow_report/insights/get` endpoint retrieves insights data associated with an Item. Insights are only calculated on credit and depository accounts.',
  })
  .input(CashflowReportInsightsGetRequestSchema)
  .output(CashflowReportInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

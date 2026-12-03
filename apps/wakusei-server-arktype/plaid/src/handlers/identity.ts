import { os } from '@orpc/server'
import {
  IdentityDocumentsUploadsGetRequestSchema,
  IdentityDocumentsUploadsGetResponseSchema,
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchListRequestSchema,
  IdentityMatchListResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
  IdentityRefreshRequestSchema,
  IdentityRefreshResponseSchema,
} from '../components'

export const postIdentityGet = os
  .route({
    method: 'POST',
    path: '/identity/get',
    tags: ['plaid'],
    summary: 'Retrieve identity data',
    description:
      'The `/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses. Only name data is guaranteed to be returned; other fields will be empty arrays if not provided by the institution.\n\nNote: In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29).',
  })
  .input(IdentityGetRequestSchema)
  .output(IdentityGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityDocumentsUploadsGet = os
  .route({
    method: 'POST',
    path: '/identity/documents/uploads/get',
    tags: ['plaid'],
    summary: 'Returns uploaded document identity',
    description:
      'Use `/identity/documents/uploads/get` to retrieve identity details when using [Identity Document Upload](https://plaid.com/docs/identity/identity-document-upload/).',
  })
  .input(IdentityDocumentsUploadsGetRequestSchema)
  .output(IdentityDocumentsUploadsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityMatch = os
  .route({
    method: 'POST',
    path: '/identity/match',
    tags: ['plaid'],
    summary: 'Retrieve identity match score',
    description:
      "The `/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nFields within the `balances` object will always be null when retrieved by `/identity/match`. Instead, use the free `/accounts/get` endpoint to request balance cached data, or `/accounts/balance/get` or `/signal/evaluate` for real-time data.",
  })
  .input(IdentityMatchRequestSchema)
  .output(IdentityMatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityMatchList = os
  .route({
    method: 'POST',
    path: '/identity/match/list',
    tags: ['plaid'],
    summary: 'List Link Identity Match attempts',
    description:
      'Returns a chronological history of Link-originated Identity Match attempts for a client, ordered by creation time with the oldest attempt first.\n\nThis endpoint requires separate enablement in addition to access to Identity Match. To request endpoint access, contact your account manager or [submit a product access support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access).\n\nResults are retained for up to one year. Attempts marked as deleted are omitted.',
  })
  .input(IdentityMatchListRequestSchema)
  .output(IdentityMatchListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityRefresh = os
  .route({
    method: 'POST',
    path: '/identity/refresh',
    tags: ['plaid'],
    summary: 'Refresh identity data',
    description:
      '`/identity/refresh` is an optional endpoint for users of the Identity product. It initiates an on-demand extraction to fetch the most up to date Identity information from the Financial Institution. This on-demand extraction takes place in addition to the periodic extractions that automatically occur for any Identity-enabled Item. If changes to Identity are discovered after calling `/identity/refresh`, Plaid will fire a webhook [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/identity/#default_update).\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/identity/refresh` is offered as an add-on to Identity and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
  })
  .input(IdentityRefreshRequestSchema)
  .output(IdentityRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

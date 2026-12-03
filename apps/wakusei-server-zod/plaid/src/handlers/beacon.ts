import { os } from '@orpc/server'
import {
  BeaconAccountRiskEvaluateRequestSchema,
  BeaconAccountRiskEvaluateResponseSchema,
  BeaconDuplicateGetRequestSchema,
  BeaconDuplicateGetResponseSchema,
  BeaconReportCreateRequestSchema,
  BeaconReportCreateResponseSchema,
  BeaconReportGetRequestSchema,
  BeaconReportGetResponseSchema,
  BeaconReportListRequestSchema,
  BeaconReportListResponseSchema,
  BeaconReportSyndicationGetRequestSchema,
  BeaconReportSyndicationGetResponseSchema,
  BeaconReportSyndicationListRequestSchema,
  BeaconReportSyndicationListResponseSchema,
  BeaconUserAccountInsightsGetRequestSchema,
  BeaconUserAccountInsightsGetResponseSchema,
  BeaconUserCreateRequestSchema,
  BeaconUserCreateResponseSchema,
  BeaconUserGetRequestSchema,
  BeaconUserGetResponseSchema,
  BeaconUserHistoryListRequestSchema,
  BeaconUserHistoryListResponseSchema,
  BeaconUserReviewRequestSchema,
  BeaconUserUpdateRequestSchema,
  BeaconUserUpdateResponseSchema,
} from '../components'

export const postBeaconAccountRiskV1Evaluate = os
  .route({
    method: 'POST',
    path: '/beacon/account_risk/v1/evaluate',
    tags: ['plaid'],
    summary: '(Deprecated) Evaluate risk of a bank account',
    description:
      'Use `/beacon/account_risk/v1/evaluate` to get risk insights for a linked account.',
    deprecated: true,
  })
  .input(BeaconAccountRiskEvaluateRequestSchema)
  .output(BeaconAccountRiskEvaluateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconUserCreate = os
  .route({
    method: 'POST',
    path: '/beacon/user/create',
    tags: ['plaid'],
    summary: '(Deprecated) Create a Beacon User',
    description:
      "Create and scan a Beacon User against your Beacon Program, according to your program's settings.\n\nWhen you submit a new user to `/beacon/user/create`, several checks are performed immediately:\n\n  - The user's PII (provided within the `user` object) is searched against all other users within the Beacon Program you specified. If a match is found that violates your program's \"Duplicate Information Filtering\" settings, the user will be returned with a status of `pending_review`.\n\n  - The user's PII is also searched against all fraud reports created by your organization across all of your Beacon Programs. If the user's data matches a fraud report that your team created, the user will be returned with a status of `rejected`.\n\n  - Finally, the user's PII is searched against all fraud reports shared with the Beacon Network by other companies. If a matching fraud report is found, the user will be returned with a `pending_review` status if your program has enabled automatic flagging based on network fraud.",
    deprecated: true,
  })
  .input(BeaconUserCreateRequestSchema)
  .output(BeaconUserCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconUserGet = os
  .route({
    method: 'POST',
    path: '/beacon/user/get',
    tags: ['plaid'],
    summary: '(Deprecated) Get a Beacon User',
    description:
      'Fetch a Beacon User.\n\nThe Beacon User is returned with all of their associated information and a `status` based on the Beacon Network duplicate record and fraud checks.\n',
    deprecated: true,
  })
  .input(BeaconUserGetRequestSchema)
  .output(BeaconUserGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconUserReview = os
  .route({
    method: 'POST',
    path: '/beacon/user/review',
    tags: ['plaid'],
    summary: '(Deprecated) Review a Beacon User',
    description:
      "Update the status of a Beacon User.\n\nWhen updating a Beacon User's status via this endpoint, Plaid validates that the status change is consistent with the related state for this Beacon User. Specifically, we will check:\n\n1. Whether there are any associated Beacon Reports connected to the Beacon User, and\n2. Whether there are any confirmed Beacon Report Syndications connected to the Beacon User.\n\nWhen updating a Beacon User's status to `rejected`, we enforce that either a Beacon Report has been created for the Beacon User or a Beacon Report Syndication has been confirmed.\nWhen updating a Beacon User's status to `cleared`, we enforce that there are no active Beacon Reports or confirmed Beacon Report Syndications associated with the user. If you previously created a Beacon Report for this user, you must delete it before updating the Beacon User's status to `cleared`.\nThere are no restrictions on updating a Beacon User's status to `pending_review`.\n\nIf these conditions are not met, the request will be rejected with an error explaining the issue.",
    deprecated: true,
  })
  .input(BeaconUserReviewRequestSchema)
  .output(BeaconUserGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconReportCreate = os
  .route({
    method: 'POST',
    path: '/beacon/report/create',
    tags: ['plaid'],
    summary: '(Deprecated) Create a Beacon Report',
    description: 'Create a fraud report for a given Beacon User.',
    deprecated: true,
  })
  .input(BeaconReportCreateRequestSchema)
  .output(BeaconReportCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconReportList = os
  .route({
    method: 'POST',
    path: '/beacon/report/list',
    tags: ['plaid'],
    summary: '(Deprecated) List Beacon Reports for a Beacon User',
    description:
      'Use the `/beacon/report/list` endpoint to view all Beacon Reports you created for a specific Beacon User. The reports returned by this endpoint are exclusively reports you created for a specific user. A Beacon User can only have one active report at a time, but a new report can be created if a previous report has been deleted. The results from this endpoint are paginated; the `next_cursor` field will be populated if there is another page of results that can be retrieved. To fetch the next page, pass the `next_cursor` value as the `cursor` parameter in the next request.',
    deprecated: true,
  })
  .input(BeaconReportListRequestSchema)
  .output(BeaconReportListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconReportSyndicationList = os
  .route({
    method: 'POST',
    path: '/beacon/report_syndication/list',
    tags: ['plaid'],
    summary: '(Deprecated) List Beacon Report Syndications for a Beacon User',
    description:
      'Use the `/beacon/report_syndication/list` endpoint to view all Beacon Reports that have been syndicated to a specific Beacon User. This endpoint returns Beacon Report Syndications which are references to Beacon Reports created either by you, or another Beacon customer, that matched the specified Beacon User. A Beacon User can have multiple active Beacon Report Syndications at once. The results from this endpoint are paginated; the `next_cursor` field will be populated if there is another page of results that can be retrieved. To fetch the next page, pass the `next_cursor` value as the `cursor` parameter in the next request.',
    deprecated: true,
  })
  .input(BeaconReportSyndicationListRequestSchema)
  .output(BeaconReportSyndicationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconReportGet = os
  .route({
    method: 'POST',
    path: '/beacon/report/get',
    tags: ['plaid'],
    summary: '(Deprecated) Get a Beacon Report',
    description: 'Returns a Beacon Report for a given Beacon Report ID.',
    deprecated: true,
  })
  .input(BeaconReportGetRequestSchema)
  .output(BeaconReportGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconReportSyndicationGet = os
  .route({
    method: 'POST',
    path: '/beacon/report_syndication/get',
    tags: ['plaid'],
    summary: '(Deprecated) Get a Beacon Report Syndication',
    description: 'Returns a Beacon Report Syndication for a given Beacon Report Syndication id.',
    deprecated: true,
  })
  .input(BeaconReportSyndicationGetRequestSchema)
  .output(BeaconReportSyndicationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconUserUpdate = os
  .route({
    method: 'POST',
    path: '/beacon/user/update',
    tags: ['plaid'],
    summary: '(Deprecated) Update the identity data of a Beacon User',
    description:
      "Update the identity data for a Beacon User in your Beacon Program or add new accounts to the Beacon User.\n\nSimilar to `/beacon/user/create`, several checks are performed immediately when you submit an identity data change to `/beacon/user/update`:\n\n  - The user's updated PII is searched against all other users within the Beacon Program you specified. If a match is found that violates your program's \"Duplicate Information Filtering\" settings, the user will be returned with a status of `pending_review`.\n\n  - The user's updated PII is also searched against all fraud reports created by your organization across all of your Beacon Programs. If the user's data matches a fraud report that your team created, the user will be returned with a status of `rejected`.\n\n  - Finally, the user's PII is searched against all fraud reports shared with the Beacon Network by other companies. If a matching fraud report is found, the user will be returned with a `pending_review` status if your program has enabled automatic flagging based on network fraud.\n\nPlaid maintains a version history for each Beacon User, so the Beacon User's identity data before and after the update is retained as separate versions.",
    deprecated: true,
  })
  .input(BeaconUserUpdateRequestSchema)
  .output(BeaconUserUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconDuplicateGet = os
  .route({
    method: 'POST',
    path: '/beacon/duplicate/get',
    tags: ['plaid'],
    summary: '(Deprecated) Get a Beacon Duplicate',
    description:
      'Returns a Beacon Duplicate for a given Beacon Duplicate id.\n\nA Beacon Duplicate represents a pair of similar Beacon Users within your organization.\n\nTwo Beacon User revisions are returned for each Duplicate record in either the `beacon_user1` or `beacon_user2` response fields.\n\nThe `analysis` field in the response indicates which fields matched between `beacon_user1` and `beacon_user2`.\n',
    deprecated: true,
  })
  .input(BeaconDuplicateGetRequestSchema)
  .output(BeaconDuplicateGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconUserHistoryList = os
  .route({
    method: 'POST',
    path: '/beacon/user/history/list',
    tags: ['plaid'],
    summary: "(Deprecated) List a Beacon User's history",
    description: 'List all changes to the Beacon User in reverse-chronological order.',
    deprecated: true,
  })
  .input(BeaconUserHistoryListRequestSchema)
  .output(BeaconUserHistoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBeaconUserAccountInsightsGet = os
  .route({
    method: 'POST',
    path: '/beacon/user/account_insights/get',
    tags: ['plaid'],
    summary: '(Deprecated) Get Account Insights for a Beacon User',
    description:
      'Get Account Insights for all Accounts linked to this Beacon User. The insights for each account are computed based on the information that was last retrieved from the financial institution.',
    deprecated: true,
  })
  .input(BeaconUserAccountInsightsGetRequestSchema)
  .output(BeaconUserAccountInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

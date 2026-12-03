import { os } from '@orpc/server'
import {
  SignalDecisionReportRequestSchema,
  SignalDecisionReportResponseSchema,
  SignalEvaluateRequestSchema,
  SignalEvaluateResponseSchema,
  SignalPrepareRequestSchema,
  SignalPrepareResponseSchema,
  SignalReturnReportRequestSchema,
  SignalReturnReportResponseSchema,
} from '../components'

export const postSignalDecisionReport = os
  .route({
    method: 'POST',
    path: '/signal/decision/report',
    tags: ['plaid'],
    summary: 'Report whether you initiated an ACH transaction',
    description:
      'After calling `/signal/evaluate`, call `/signal/decision/report` to report whether the transaction was initiated. This endpoint will return an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error if called a second time with a different value for `initiated`.',
  })
  .input(SignalDecisionReportRequestSchema)
  .output(SignalDecisionReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignalEvaluate = os
  .route({
    method: 'POST',
    path: '/signal/evaluate',
    tags: ['plaid'],
    summary: 'Evaluate a planned ACH transaction',
    description:
      'Use `/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment (such as a risk score and risk tier) and additional risk signals.\n\nIn order to obtain a valid score for an ACH transaction, Plaid must have an access token for the account, and the Item must be healthy (receiving product updates) or have recently been in a healthy state. If the transaction does not meet eligibility requirements, an error will be returned corresponding to the underlying cause. If `/signal/evaluate` is called on the same transaction multiple times within a 24-hour period, cached results may be returned. For more information please refer to the error documentation on [Item errors](/docs/errors/item/) and [Link in Update Mode](/docs/link/update-mode/).\n\nNote: This request may take some time to complete if Signal is being added to an existing Item. This is because Plaid must communicate directly with the institution when retrieving the data for the first time.',
  })
  .input(SignalEvaluateRequestSchema)
  .output(SignalEvaluateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignalPrepare = os
  .route({
    method: 'POST',
    path: '/signal/prepare',
    tags: ['plaid'],
    summary: 'Opt-in an Item to Signal',
    description:
      'When Link is not initialized with Signal, call `/signal/prepare` to opt-in that Item to the Signal data collection process, developing a Signal score.\n\nIf you are using other Plaid products after Link, e.g. Identity or Assets, call `/signal/prepare` after those product calls are complete.\n\nExample flow: Link is initialized with Auth, call `/auth/get` for the account and routing number, call `/identity/get` to retrieve bank ownership details, then call `/signal/prepare` to begin Signal data collection. Later, once you have obtained details about the proposed transaction from the user, call `/signal/evaluate` for a Signal score. For more information please see [Recommendations for initializing Link with specific product combinations](https://www.plaid.com/docs/link/initializing-products/#recommendations-for-initializing-link-with-specific-product-combinations).',
  })
  .input(SignalPrepareRequestSchema)
  .output(SignalPrepareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignalReturnReport = os
  .route({
    method: 'POST',
    path: '/signal/return/report',
    tags: ['plaid'],
    summary: 'Report a return for an ACH transaction',
    description:
      'Call the `/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.',
  })
  .input(SignalReturnReportRequestSchema)
  .output(SignalReturnReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

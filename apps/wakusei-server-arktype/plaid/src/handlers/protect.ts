import { os } from '@orpc/server'
import {
  ProtectCashAdvanceDecisionCreateRequestSchema,
  ProtectCashAdvanceDecisionCreateResponseSchema,
  ProtectCashAdvanceFeedbackUploadRequestSchema,
  ProtectCashAdvanceFeedbackUploadResponseSchema,
  ProtectCashAdvanceRepaymentCreateRequestSchema,
  ProtectCashAdvanceRepaymentCreateResponseSchema,
  ProtectComputeRequestSchema,
  ProtectComputeResponseSchema,
  ProtectEventGetRequestSchema,
  ProtectEventGetResponseSchema,
  ProtectEventSendRequestSchema,
  ProtectEventSendResponseSchema,
  ProtectReportCreateRequestSchema,
  ProtectReportCreateResponseSchema,
  ProtectUserInsightsGetRequestSchema,
  ProtectUserInsightsGetResponseSchema,
} from '../components'

export const postProtectUserInsightsGet = os
  .route({
    method: 'POST',
    path: '/protect/user/insights/get',
    tags: ['plaid'],
    summary: 'Get Protect user insights',
    description:
      'Use this endpoint to get basic information about a user as it relates to their fraud profile with Protect.',
  })
  .input(ProtectUserInsightsGetRequestSchema)
  .output(ProtectUserInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProtectReportCreate = os
  .route({
    method: 'POST',
    path: '/protect/report/create',
    tags: ['plaid'],
    summary: 'Create a Protect report',
    description:
      'Use this endpoint to create a Protect report to document fraud incidents, investigation outcomes, or other risk events. This endpoint allows you to report various types of incidents including account takeovers, identity fraud, unauthorized transactions, and other security events. The reported data helps improve fraud detection models and provides valuable feedback to enhance the overall security of the Plaid network.\n\nReports can be created for confirmed incidents that have been fully investigated, or for suspected incidents that require further review. You can associate reports with specific users, sessions, or transactions to provide comprehensive context about the incident. Each report must include `user_id`, `client_user_id`, or an `incident_event` with at least one supported identifier: `link_session_id`, `idv_session_id`, `protect_event_id`, `signal_client_transaction_id`, or `access_token`. Context fields such as `internal_reference`, `time`, `amount`, and `bank_account` do not satisfy this identifier requirement.',
  })
  .input(ProtectReportCreateRequestSchema)
  .output(ProtectReportCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProtectCashAdvanceDecisionCreate = os
  .route({
    method: 'POST',
    path: '/protect/cash_advance/decision/create',
    tags: ['plaid'],
    summary: 'Record a cash advance decision',
    description:
      "Use this endpoint to record a cash-advance decision as feedback. A decision is a determination of whether to approve a user's requested advance and on what terms.",
  })
  .input(ProtectCashAdvanceDecisionCreateRequestSchema)
  .output(ProtectCashAdvanceDecisionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProtectCashAdvanceRepaymentCreate = os
  .route({
    method: 'POST',
    path: '/protect/cash_advance/repayment/create',
    tags: ['plaid'],
    summary: 'Record a cash advance repayment',
    description:
      'Use this endpoint to record a cash-advance repayment as feedback. A repayment is a record paying back all or some of a previously-taken cash-advance.',
  })
  .input(ProtectCashAdvanceRepaymentCreateRequestSchema)
  .output(ProtectCashAdvanceRepaymentCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProtectCashAdvanceFeedbackUpload = os
  .route({
    method: 'POST',
    path: '/protect/cash_advance/feedback/upload',
    tags: ['plaid'],
    summary: 'Upload a file of cash advance feedback',
    description:
      'Upload a CSV file of cash advance decision or repayment feedback. Each row is equivalent to one call to `/protect/cash_advance/decision/create` or `/protect/cash_advance/repayment/create`. Send the request as `multipart/form-data` with `client_id` and `secret` in the `PLAID-CLIENT-ID` and `PLAID-SECRET` headers. The file is accepted for asynchronous processing; the response contains a `request_id` and an `upload_id` that identifies the upload.',
  })
  .input(ProtectCashAdvanceFeedbackUploadRequestSchema)
  .output(ProtectCashAdvanceFeedbackUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProtectCompute = os
  .route({
    method: 'POST',
    path: '/protect/compute',
    tags: ['plaid'],
    summary: 'Compute Protect Trust Index scores and subscores',
    description:
      'Compute a Protect Trust Index score for a user. The model selected determines what is scored and what additional fields the response contains. For example, `ti-link-session-3-<client>` scores a completed Link session for fraud risk; `cash-advance-ongoing-<client>-1.0` scores repayment risk for a cash advance, additionally populating per-amount-bucket subscores. Cash-advance models require that the user have a Plaid Item with Transactions enabled, or an Assets Report, before scoring.\n\nThe endpoint returns HTTP 400 with `error_type` = `INVALID_REQUEST` and `error_code` = `FAILED_PRECONDITION` when a required precondition is not met: for link-session models, when the Link session has not completed; for cash-advance models, when the user has not successfully linked any Item. For device-session models, the endpoint may return retryable `error_code` = `SESSION_NOT_READY` until the Protect SDK has delivered device data for the session.',
  })
  .input(ProtectComputeRequestSchema)
  .output(ProtectComputeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProtectEventSend = os
  .route({
    method: 'POST',
    path: '/protect/event/send',
    tags: ['plaid'],
    summary: 'Send a new event to enrich user data',
    description:
      'Send a new event to enrich user data and optionally get a Trust Index score for the event.',
    deprecated: true,
  })
  .input(ProtectEventSendRequestSchema)
  .output(ProtectEventSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProtectEventGet = os
  .route({
    method: 'POST',
    path: '/protect/event/get',
    tags: ['plaid'],
    summary: 'Get information about a user event',
    description:
      'Get information about a user event including Trust Index score and fraud attributes.',
    deprecated: true,
  })
  .input(ProtectEventGetRequestSchema)
  .output(ProtectEventGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

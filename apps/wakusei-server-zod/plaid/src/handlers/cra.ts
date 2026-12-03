import { os } from '@orpc/server'
import {
  CRALoansRegisterRequestSchema,
  CraCheckReportBaseReportGetRequestSchema,
  CraCheckReportBaseReportGetResponseSchema,
  CraCheckReportCashflowInsightsGetRequestSchema,
  CraCheckReportCashflowInsightsGetResponseSchema,
  CraCheckReportCreateRequestSchema,
  CraCheckReportCreateResponseSchema,
  CraCheckReportIncomeInsightsGetRequestSchema,
  CraCheckReportIncomeInsightsGetResponseSchema,
  CraCheckReportLendScoreGetRequestSchema,
  CraCheckReportLendScoreGetResponseSchema,
  CraCheckReportNetworkInsightsGetRequestSchema,
  CraCheckReportNetworkInsightsGetResponseSchema,
  CraCheckReportPDFGetRequestSchema,
  CraCheckReportPartnerInsightsGetRequestSchema,
  CraCheckReportPartnerInsightsGetResponseSchema,
  CraCheckReportVerificationGetRequestSchema,
  CraCheckReportVerificationGetResponseSchema,
  CraCheckReportVerificationPdfGetRequestSchema,
  CraCreditProfileReportGetRequestSchema,
  CraCreditProfileReportGetResponseSchema,
  CraLoanUnregisterResponseSchema,
  CraLoansApplicationsRegisterRequestSchema,
  CraLoansApplicationsRegisterResponseSchema,
  CraLoansRegisterResponseSchema,
  CraLoansUnregisterRequestSchema,
  CraLoansUpdateRequestSchema,
  CraLoansUpdateResponseSchema,
  CraMonitoringInsightsGetRequestSchema,
  CraMonitoringInsightsGetResponseSchema,
  CraMonitoringInsightsSubscribeRequestSchema,
  CraMonitoringInsightsSubscribeResponseSchema,
  CraMonitoringInsightsUnsubscribeRequestSchema,
  CraMonitoringInsightsUnsubscribeResponseSchema,
  CraPartnerInsightsGetRequestSchema,
  CraPartnerInsightsGetResponseSchema,
  CraReportCreateRequestSchema,
  CraReportCreateResponseSchema,
  CraReportGetRequestSchema,
  CraReportGetResponseSchema,
  CraServicingSubscriptionCreateRequestSchema,
  CraServicingSubscriptionCreateResponseSchema,
  CraServicingSubscriptionDeleteRequestSchema,
  CraServicingSubscriptionDeleteResponseSchema,
  CraServicingSubscriptionGetRequestSchema,
  CraServicingSubscriptionGetResponseSchema,
  CraServicingSubscriptionListRequestSchema,
  CraServicingSubscriptionListResponseSchema,
  CraServicingSubscriptionUpdateRequestSchema,
  CraServicingSubscriptionUpdateResponseSchema,
} from '../components'

export const postCraMonitoringInsightsSubscribe = os
  .route({
    method: 'POST',
    path: '/cra/monitoring_insights/subscribe',
    tags: ['plaid'],
    summary: '(Legacy) Subscribe to Cash Flow Updates',
    description:
      "This endpoint allows you to subscribe to insights for a user's linked CRA Item, which are updated between one and four times per day (best-effort). Only one Item per user may be subscribed. This endpoint is part of the legacy Cash Flow Updates product and is available only to integrations already using it; other integrations should use `/cra/servicing/subscription/create` instead.",
    deprecated: true,
  })
  .input(CraMonitoringInsightsSubscribeRequestSchema)
  .output(CraMonitoringInsightsSubscribeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraMonitoringInsightsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/cra/monitoring_insights/unsubscribe',
    tags: ['plaid'],
    summary: '(Legacy) Unsubscribe from Cash Flow Updates',
    description:
      'This endpoint allows you to remove a subscription created by `/cra/monitoring_insights/subscribe`. This endpoint is part of the legacy Cash Flow Updates product and is available only to integrations already using it; other integrations should use `/cra/servicing/subscription/delete` instead.',
    deprecated: true,
  })
  .input(CraMonitoringInsightsUnsubscribeRequestSchema)
  .output(CraMonitoringInsightsUnsubscribeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraMonitoringInsightsGet = os
  .route({
    method: 'POST',
    path: '/cra/monitoring_insights/get',
    tags: ['plaid'],
    summary: '(Legacy) Retrieve a Cash Flow Updates report',
    description:
      'This endpoint allows you to retrieve a Cash Flow Updates report by passing in the `user_id` referred to in the webhook you received. This endpoint is part of the legacy Cash Flow Updates product and is available only to integrations already using it. CRA Servicing has no direct equivalent; other integrations should handle the `CRA_REPORT_UPDATED` webhook and pass its `report_id` to the relevant product `/get` endpoint, such as `/cra/check_report/base_report/get`.',
    deprecated: true,
  })
  .input(CraMonitoringInsightsGetRequestSchema)
  .output(CraMonitoringInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraPartnerInsightsGet = os
  .route({
    method: 'POST',
    path: '/cra/partner_insights/get',
    tags: ['plaid'],
    summary: 'Retrieve cash flow insights from the bank accounts used for income verification',
    description: '`/cra/partner_insights/get` returns cash flow insights for a specified user.',
  })
  .input(CraPartnerInsightsGetRequestSchema)
  .output(CraPartnerInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportIncomeInsightsGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/income_insights/get',
    tags: ['plaid'],
    summary: "Retrieve income insights from your user's banks",
    description:
      'This endpoint allows you to retrieve the Income Insights report for your user. You should call this endpoint after you\'ve received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn\'t have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.\n\nNOTE: The following schema was updated in April 2026 to reflect the response when the provided version is "II2". Please see [this document](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.0#heading=h.rudamzinus2i) for guidance on migrating to II2 if you are currently using the II1 version, and [this section](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.0#bookmark=id.tdcc2wpk0h60) for an example II1 response along with its [documentation](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.36c85n2ircqk#heading=h.79dwr5c1iszl).',
  })
  .input(CraCheckReportIncomeInsightsGetRequestSchema)
  .output(CraCheckReportIncomeInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportBaseReportGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/base_report/get',
    tags: ['plaid'],
    summary: 'Retrieve a Base Report',
    description:
      "This endpoint allows you to retrieve the Base Report for your user, allowing you to receive comprehensive bank account and cash flow data. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the base report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
  })
  .input(CraCheckReportBaseReportGetRequestSchema)
  .output(CraCheckReportBaseReportGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportPdfGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/pdf/get',
    tags: ['plaid'],
    summary: 'Retrieve a Consumer Report as a PDF',
    description:
      '`/cra/check_report/pdf/get` retrieves the most recent Consumer Report in PDF format. The most recent Base Report for the user is always included. Use the `add_ons` field to also include the most recent Income Insights, Partner Insights or LendScore report in the PDF.',
  })
  .input(CraCheckReportPDFGetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportCreate = os
  .route({
    method: 'POST',
    path: '/cra/check_report/create',
    tags: ['plaid'],
    summary: 'Refresh or create a Consumer Report',
    description:
      'Use `/cra/check_report/create` to refresh data in an existing report. A Consumer Report will last for 24 hours before expiring; you should call any `/get` endpoints on the report before it expires. If a report expires, you can call `/cra/check_report/create` again to re-generate it and refresh the data in the report. The report is generated from all Items associated with the user, excluding [duplicate Items](https://plaid.com/docs/check/add-to-app/#duplicate-items) and Items that cannot supply data.\n\nEach call to `/cra/check_report/create` creates a new, independent report. `/get` endpoints will retrieve the most recently created report for the requested user.',
  })
  .input(CraCheckReportCreateRequestSchema)
  .output(CraCheckReportCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportPartnerInsightsGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/partner_insights/get',
    tags: ['plaid'],
    summary: 'Retrieve cash flow insights from partners',
    description:
      "This endpoint allows you to retrieve the Partner Insights report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
  })
  .input(CraCheckReportPartnerInsightsGetRequestSchema)
  .output(CraCheckReportPartnerInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportCashflowInsightsGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/cashflow_insights/get',
    tags: ['plaid'],
    summary: "Retrieve cash flow insights from your user's banking data",
    description:
      "This endpoint allows you to retrieve the Cashflow Insights report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
  })
  .input(CraCheckReportCashflowInsightsGetRequestSchema)
  .output(CraCheckReportCashflowInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportLendScoreGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/lend_score/get',
    tags: ['plaid'],
    summary: "Retrieve the LendScore from your user's banking data",
    description:
      "This endpoint allows you to retrieve the LendScore report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
  })
  .input(CraCheckReportLendScoreGetRequestSchema)
  .output(CraCheckReportLendScoreGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportNetworkInsightsGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/network_insights/get',
    tags: ['plaid'],
    summary: 'Retrieve network attributes for the user',
    description:
      "This endpoint allows you to retrieve the Network Insights report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
  })
  .input(CraCheckReportNetworkInsightsGetRequestSchema)
  .output(CraCheckReportNetworkInsightsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportVerificationGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/verification/get',
    tags: ['plaid'],
    summary: 'Retrieve various home lending reports for a user',
    description:
      "This endpoint allows you to retrieve home lending reports for a user. To obtain a VoA or Employment Refresh report, you need to make sure that `cra_base_report` is included in the `products` parameter when calling `/link/token/create` or `/cra/check_report/create`.\n\nYou should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`.\n\nIf the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
  })
  .input(CraCheckReportVerificationGetRequestSchema)
  .output(CraCheckReportVerificationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCheckReportVerificationPdfGet = os
  .route({
    method: 'POST',
    path: '/cra/check_report/verification/pdf/get',
    tags: ['plaid'],
    summary: 'Retrieve a Consumer Report as a Verification PDF',
    description:
      "The `/cra/check_report/verification/pdf/get` endpoint retrieves the most recent Consumer Report in PDF format, specifically formatted for Home Lending verification use cases. Before calling this endpoint, ensure that you've created a VOA report through Link or the `/cra/check_report/create` endpoint, and have received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook.\n\nThe response to `/cra/check_report/verification/pdf/get` is the PDF binary data. The `request_id`  is returned in the `Plaid-Request-ID` header.",
  })
  .input(CraCheckReportVerificationPdfGetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraLoansApplicationsRegister = os
  .route({
    method: 'POST',
    path: '/cra/loans/applications/register',
    tags: ['plaid'],
    summary: 'Register loan applications and decisions',
    description: '`/cra/loans/applications/register` registers loan applications and decisions.',
  })
  .input(CraLoansApplicationsRegisterRequestSchema)
  .output(CraLoansApplicationsRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraLoansRegister = os
  .route({
    method: 'POST',
    path: '/cra/loans/register',
    tags: ['plaid'],
    summary: 'Register a list of loans to their applicants',
    description: '`/cra/loans/register` registers a list of loans to their applicants.',
  })
  .input(CRALoansRegisterRequestSchema)
  .output(CraLoansRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraLoansUpdate = os
  .route({
    method: 'POST',
    path: '/cra/loans/update',
    tags: ['plaid'],
    summary: 'Update loan data',
    description:
      '`/cra/loans/update` updates loan information such as the status and payment history.',
  })
  .input(CraLoansUpdateRequestSchema)
  .output(CraLoansUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraLoansUnregister = os
  .route({
    method: 'POST',
    path: '/cra/loans/unregister',
    tags: ['plaid'],
    summary: 'Unregister a list of loans',
    description:
      '`/cra/loans/unregister` indicates the loans have reached a final status and no further updates are expected.',
  })
  .input(CraLoansUnregisterRequestSchema)
  .output(CraLoanUnregisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraServicingSubscriptionCreate = os
  .route({
    method: 'POST',
    path: '/cra/servicing/subscription/create',
    tags: ['plaid'],
    summary: 'Create a CRA servicing subscription',
    description:
      '`/cra/servicing/subscription/create` subscribes a user to CRA report-update webhooks for a given scope.',
  })
  .input(CraServicingSubscriptionCreateRequestSchema)
  .output(CraServicingSubscriptionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraServicingSubscriptionDelete = os
  .route({
    method: 'POST',
    path: '/cra/servicing/subscription/delete',
    tags: ['plaid'],
    summary: 'Delete a CRA servicing subscription',
    description:
      '`/cra/servicing/subscription/delete` removes the CRA servicing subscription identified by `subscription_id`.',
  })
  .input(CraServicingSubscriptionDeleteRequestSchema)
  .output(CraServicingSubscriptionDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraServicingSubscriptionGet = os
  .route({
    method: 'POST',
    path: '/cra/servicing/subscription/get',
    tags: ['plaid'],
    summary: 'Get a CRA servicing subscription',
    description:
      '`/cra/servicing/subscription/get` returns the CRA servicing subscription identified by `subscription_id`.',
  })
  .input(CraServicingSubscriptionGetRequestSchema)
  .output(CraServicingSubscriptionGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraServicingSubscriptionList = os
  .route({
    method: 'POST',
    path: '/cra/servicing/subscription/list',
    tags: ['plaid'],
    summary: "List a user's CRA servicing subscriptions",
    description:
      '`/cra/servicing/subscription/list` returns all CRA servicing subscriptions for a user, across scopes.',
  })
  .input(CraServicingSubscriptionListRequestSchema)
  .output(CraServicingSubscriptionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraServicingSubscriptionUpdate = os
  .route({
    method: 'POST',
    path: '/cra/servicing/subscription/update',
    tags: ['plaid'],
    summary: 'Update a CRA servicing subscription',
    description:
      '`/cra/servicing/subscription/update` modifies an existing CRA servicing subscription. Fields left blank are unchanged; provided fields overwrite the current value. Use `reset_fields` to clear fields.',
  })
  .input(CraServicingSubscriptionUpdateRequestSchema)
  .output(CraServicingSubscriptionUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraReportCreate = os
  .route({
    method: 'POST',
    path: '/cra/report/create',
    tags: ['plaid'],
    summary: 'Generate an updated Consumer Report for your user',
    description:
      "`/cra/report/create` generates a Consumer Report for a user. With `scope` set to `PLAID_NETWORK`, the report is generated from the Plaid Network view of the user's profile. With `CLIENT_USER`, the report is generated from only the Items the user linked to your client.\n\nEach requested product is generated asynchronously. Use the returned `report_id` to retrieve the report once its products are ready.",
  })
  .input(CraReportCreateRequestSchema)
  .output(CraReportCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraReportGet = os
  .route({
    method: 'POST',
    path: '/cra/report/get',
    tags: ['plaid'],
    summary: 'Retrieve a Consumer Report for your user',
    description: '`/cra/report/get` retrieves a Consumer Report for a user.',
  })
  .input(CraReportGetRequestSchema)
  .output(CraReportGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCraCreditProfileReportGet = os
  .route({
    method: 'POST',
    path: '/cra/credit_profile/report/get',
    tags: ['plaid'],
    summary: 'Retrieve the credit profile report for a user',
    description: '`/cra/credit_profile/report/get` retrieves a credit profile report for a user.',
  })
  .input(CraCreditProfileReportGetRequestSchema)
  .output(CraCreditProfileReportGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

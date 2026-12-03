import { os } from '@orpc/server'
import {
  AssetReportFreddieGetRequestSchema,
  AssetReportFreddieGetResponseSchema,
  AssetReportGetResponseSchema,
  CreditAuditCopyTokenCreateRequestSchema,
  CreditAuditCopyTokenCreateResponseSchema,
  CreditAuditCopyTokenRemoveRequestSchema,
  CreditAuditCopyTokenRemoveResponseSchema,
  CreditAuditCopyTokenUpdateRequestSchema,
  CreditAuditCopyTokenUpdateResponseSchema,
  CreditBankIncomeGetRequestSchema,
  CreditBankIncomeGetResponseSchema,
  CreditBankIncomePDFGetRequestSchema,
  CreditBankIncomeRefreshRequestSchema,
  CreditBankIncomeRefreshResponseSchema,
  CreditEmploymentGetRequestSchema,
  CreditEmploymentGetResponseSchema,
  CreditFreddieMacReportsGetRequestSchema,
  CreditFreddieMacReportsGetResponseSchema,
  CreditPayrollIncomeGetRequestSchema,
  CreditPayrollIncomeGetResponseSchema,
  CreditPayrollIncomePrecheckRequestSchema,
  CreditPayrollIncomePrecheckResponseSchema,
  CreditPayrollIncomeRefreshRequestSchema,
  CreditPayrollIncomeRefreshResponseSchema,
  CreditRelayCreateRequestSchema,
  CreditRelayCreateResponseSchema,
  CreditRelayGetRequestSchema,
  CreditRelayRefreshRequestSchema,
  CreditRelayRefreshResponseSchema,
  CreditRelayRemoveRequestSchema,
  CreditRelayRemoveResponseSchema,
  CreditSessionsGetRequestSchema,
  CreditSessionsGetResponseSchema,
} from '../components'

export const postCreditAssetReportFreddieMacGet = os
  .route({
    method: 'POST',
    path: '/credit/asset_report/freddie_mac/get',
    tags: ['plaid'],
    summary:
      'Retrieve an Asset Report with Freddie Mac format. Only Freddie Mac can use this endpoint.',
    description:
      "The `credit/asset_report/freddie_mac/get` endpoint retrieves the Asset Report in Freddie Mac's JSON format.",
  })
  .input(AssetReportFreddieGetRequestSchema)
  .output(AssetReportFreddieGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditAuditCopyTokenCreate = os
  .route({
    method: 'POST',
    path: '/credit/audit_copy_token/create',
    tags: ['plaid'],
    summary: 'Create Asset or Income Report Audit Copy Token',
    description:
      'Plaid can create an Audit Copy token of an Asset Report and/or Income Report to share with participating Government Sponsored Entity (GSE). If you participate in the Day 1 Certainty™ program, Plaid can supply an Audit Copy token directly to Fannie Mae on your behalf. An Audit Copy token contains the same underlying data as the Asset Report and/or Income Report (result of /credit/payroll_income/get).\n\nUse the `/credit/audit_copy_token/create` endpoint to create an `audit_copy_token` and then pass that token to the GSE who needs access.',
  })
  .input(CreditAuditCopyTokenCreateRequestSchema)
  .output(CreditAuditCopyTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditAuditCopyTokenRemove = os
  .route({
    method: 'POST',
    path: '/credit/audit_copy_token/remove',
    tags: ['plaid'],
    summary: 'Remove an Audit Copy token',
    description:
      'The `/credit/audit_copy_token/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Report data and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.',
  })
  .input(CreditAuditCopyTokenRemoveRequestSchema)
  .output(CreditAuditCopyTokenRemoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditAuditCopyTokenUpdate = os
  .route({
    method: 'POST',
    path: '/credit/audit_copy_token/update',
    tags: ['plaid'],
    summary: 'Update an Audit Copy Token',
    description:
      'The `/credit/audit_copy_token/update` endpoint updates the Audit Copy Token by adding the report tokens in the `report_tokens` field to the `audit_copy_token`. If the Audit Copy Token already contains a report of a certain type, it will be replaced with the token provided in the `report_tokens` field.',
  })
  .input(CreditAuditCopyTokenUpdateRequestSchema)
  .output(CreditAuditCopyTokenUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditBankIncomeGet = os
  .route({
    method: 'POST',
    path: '/credit/bank_income/get',
    tags: ['plaid'],
    summary: 'Retrieve information from the bank accounts used for income verification',
    description:
      '`/credit/bank_income/get` returns the bank income report(s) for a specified user.',
  })
  .input(CreditBankIncomeGetRequestSchema)
  .output(CreditBankIncomeGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditBankIncomePdfGet = os
  .route({
    method: 'POST',
    path: '/credit/bank_income/pdf/get',
    tags: ['plaid'],
    summary:
      'Retrieve information from the bank accounts used for income verification in PDF format',
    description:
      '`/credit/bank_income/pdf/get` returns the most recent bank income report for a specified user in PDF format.',
    successDescription: 'A PDF of the Bank Income Report',
  })
  .input(CreditBankIncomePDFGetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditBankIncomeRefresh = os
  .route({
    method: 'POST',
    path: '/credit/bank_income/refresh',
    tags: ['plaid'],
    summary: "Refresh a user's bank income information",
    description:
      '`/credit/bank_income/refresh` refreshes the bank income report data for a specific user.',
  })
  .input(CreditBankIncomeRefreshRequestSchema)
  .output(CreditBankIncomeRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditEmploymentGet = os
  .route({
    method: 'POST',
    path: '/credit/employment/get',
    tags: ['plaid'],
    summary: "Retrieve a summary of an individual's employment information",
    description:
      "`/credit/employment/get` returns a list of items with employment information from a user's payroll provider that was verified by an end user.",
  })
  .input(CreditEmploymentGetRequestSchema)
  .output(CreditEmploymentGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditFreddieMacReportsGet = os
  .route({
    method: 'POST',
    path: '/credit/freddie_mac/reports/get',
    tags: ['plaid'],
    summary:
      'Retrieve an Asset Report with Freddie Mac format (aka VOA - Verification Of Assets), and a Verification Of Employment (VOE) report if this one is available. Only Freddie Mac can use this endpoint.',
    description:
      'The `credit/asset_report/freddie_mac/get` endpoint retrieves the Verification of Assets and Verification of Employment reports.',
  })
  .input(CreditFreddieMacReportsGetRequestSchema)
  .output(CreditFreddieMacReportsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditPayrollIncomeGet = os
  .route({
    method: 'POST',
    path: '/credit/payroll_income/get',
    tags: ['plaid'],
    summary: "Retrieve a user's payroll information",
    description:
      'This endpoint gets payroll income information for a specific user, either as a result of the user connecting to their payroll provider or uploading a pay related document.',
  })
  .input(CreditPayrollIncomeGetRequestSchema)
  .output(CreditPayrollIncomeGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditPayrollIncomePrecheck = os
  .route({
    method: 'POST',
    path: '/credit/payroll_income/precheck',
    tags: ['plaid'],
    summary: 'Check income verification eligibility and optimize conversion',
    description:
      '`/credit/payroll_income/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification. If the user is eligible for digital verification, that information will be associated with the user token, and in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.\n\nWhile all request fields are optional, providing `employer` data will increase the chance of receiving a useful result.\n\nWhen testing in Sandbox, you can control the results by providing special test values in the `employer` and `access_tokens` fields. `employer_good` and `employer_bad` will result in `HIGH` and `LOW` confidence values, respectively. `employer_multi` will result in a `HIGH` confidence with multiple payroll options. Likewise, `access_good` and `access_bad` will result in `HIGH` and `LOW` confidence values, respectively. Any other value for `employer` and `access_tokens` in Sandbox will result in `UNKNOWN` confidence.',
  })
  .input(CreditPayrollIncomePrecheckRequestSchema)
  .output(CreditPayrollIncomePrecheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditPayrollIncomeRefresh = os
  .route({
    method: 'POST',
    path: '/credit/payroll_income/refresh',
    tags: ['plaid'],
    summary: 'Refresh a digital payroll income verification',
    description:
      '`/credit/payroll_income/refresh` refreshes a given digital payroll income verification.',
    successDescription: 'success',
  })
  .input(CreditPayrollIncomeRefreshRequestSchema)
  .output(CreditPayrollIncomeRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditRelayCreate = os
  .route({
    method: 'POST',
    path: '/credit/relay/create',
    tags: ['plaid'],
    summary: 'Create a relay token to share an Asset Report with a partner client (beta)',
    description:
      "Plaid can share an Asset Report directly with a participating third party on your behalf. The shared Asset Report is the exact same Asset Report originally created in `/asset_report/create`.\n\nTo grant a third party access to an Asset Report, use the `/credit/relay/create` endpoint to create a `relay_token` and then pass that token to your third party. Each third party has its own `secondary_client_id`; for example, `ce5bd328dcd34123456`. You'll need to create a separate `relay_token` for each third party that needs access to the report on your behalf.",
  })
  .input(CreditRelayCreateRequestSchema)
  .output(CreditRelayCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditRelayGet = os
  .route({
    method: 'POST',
    path: '/credit/relay/get',
    tags: ['plaid'],
    summary: 'Retrieve the reports associated with a relay token that was shared with you (beta)',
    description:
      '`/credit/relay/get` allows third parties to receive a report that was shared with them, using a `relay_token` that was created by the report owner.',
  })
  .input(CreditRelayGetRequestSchema)
  .output(AssetReportGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditRelayRefresh = os
  .route({
    method: 'POST',
    path: '/credit/relay/refresh',
    tags: ['plaid'],
    summary: 'Refresh a report of a relay token (beta)',
    description:
      'The `/credit/relay/refresh` endpoint allows third parties to refresh a report that was relayed to them, using a `relay_token` that was created by the report owner. A new report will be created with the original report parameters, but with the most recent data available based on the `days_requested` value of the original report.',
  })
  .input(CreditRelayRefreshRequestSchema)
  .output(CreditRelayRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditRelayRemove = os
  .route({
    method: 'POST',
    path: '/credit/relay/remove',
    tags: ['plaid'],
    summary: 'Remove relay token (beta)',
    description:
      'The `/credit/relay/remove` endpoint allows you to invalidate a `relay_token`. The third party holding the token will no longer be able to access or refresh the reports which the `relay_token` gives access to. The original report, associated Items, and other relay tokens that provide access to the same report are not affected and will remain accessible after removing the given `relay_token`.',
  })
  .input(CreditRelayRemoveRequestSchema)
  .output(CreditRelayRemoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditSessionsGet = os
  .route({
    method: 'POST',
    path: '/credit/sessions/get',
    tags: ['plaid'],
    summary: 'Retrieve Link sessions for your user',
    description:
      'This endpoint can be used for your end users after they complete the Link flow. This endpoint returns a list of Link sessions that your user completed, where each session includes the results from the Link flow.\n\nThese results include details about the Item that was created and some product related metadata (showing, for example, whether the user finished the bank income verification step).',
  })
  .input(CreditSessionsGetRequestSchema)
  .output(CreditSessionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

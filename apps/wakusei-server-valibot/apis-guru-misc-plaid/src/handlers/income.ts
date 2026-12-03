import { os } from '@orpc/server'
import {
  IncomeVerificationCreateRequestSchema,
  IncomeVerificationCreateResponseSchema,
  IncomeVerificationDocumentsDownloadRequestSchema,
  IncomeVerificationPaystubsGetRequestSchema,
  IncomeVerificationPaystubsGetResponseSchema,
  IncomeVerificationPrecheckRequestSchema,
  IncomeVerificationPrecheckResponseSchema,
  IncomeVerificationTaxformsGetRequestSchema,
  IncomeVerificationTaxformsGetResponseSchema,
} from '../components'

export const postIncomeVerificationCreate = os
  .route({
    method: 'POST',
    path: '/income/verification/create',
    tags: ['plaid'],
    summary: '(Deprecated) Create an income verification instance',
    description:
      '`/income/verification/create` begins the income verification process by returning an `income_verification_id`. You can then provide the `income_verification_id` to `/link/token/create` under the `income_verification` parameter in order to create a Link instance that will prompt the user to go through the income verification flow. Plaid will fire an `INCOME` webhook once the user completes the Payroll Income flow, or when the uploaded documents in the Document Income flow have finished processing. ',
    deprecated: true,
  })
  .input(IncomeVerificationCreateRequestSchema)
  .output(IncomeVerificationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncomeVerificationDocumentsDownload = os
  .route({
    method: 'POST',
    path: '/income/verification/documents/download',
    tags: ['plaid'],
    summary: '(Deprecated) Download the original documents used for income verification',
    description:
      '`/income/verification/documents/download` provides the ability to download the source documents associated with the verification.\n\nIf Document Income was used, the documents will be those the user provided in Link. For Payroll Income, the most recent files available\nfor download from the payroll provider will be available from this endpoint.\n\nThe response to `/income/verification/documents/download` is a ZIP file in binary data. If a `document_id` is passed, a single document will be contained in this file.\nIf not, the response will contain all documents associated with the verification.\n\nThe `request_id` is returned in the `Plaid-Request-ID` header.',
    deprecated: true,
    successDescription:
      'A ZIP file containing source documents(s) used as the basis for income verification.',
  })
  .input(IncomeVerificationDocumentsDownloadRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncomeVerificationPaystubsGet = os
  .route({
    method: 'POST',
    path: '/income/verification/paystubs/get',
    tags: ['plaid'],
    summary: '(Deprecated) Retrieve information from the paystubs used for income verification',
    description:
      "`/income/verification/paystubs/get` returns the information collected from the paystubs that were used to verify an end user's income. It can be called once the status of the verification has been set to `VERIFICATION_STATUS_PROCESSING_COMPLETE`, as reported by the `INCOME: verification_status` webhook. Attempting to call the endpoint before verification has been completed will result in an error.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/get` instead.",
    deprecated: true,
  })
  .input(IncomeVerificationPaystubsGetRequestSchema)
  .output(IncomeVerificationPaystubsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncomeVerificationPrecheck = os
  .route({
    method: 'POST',
    path: '/income/verification/precheck',
    tags: ['plaid'],
    summary: '(Deprecated) Check digital income verification eligibility and optimize conversion',
    description:
      '`/income/verification/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification and returns a `precheck_id` that can be provided to `/link/token/create`. If the user is eligible for digital verification, providing the `precheck_id` in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the `precheck_id` can still be provided to `/link/token/create` and the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.\n\nWhile all request fields are optional, providing either `employer` or `transactions_access_tokens` data will increase the chance of receiving a useful result.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/precheck` instead.',
    deprecated: true,
  })
  .input(IncomeVerificationPrecheckRequestSchema)
  .output(IncomeVerificationPrecheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncomeVerificationTaxformsGet = os
  .route({
    method: 'POST',
    path: '/income/verification/taxforms/get',
    tags: ['plaid'],
    summary:
      '(Deprecated) Retrieve information from the tax documents used for income verification',
    description:
      "`/income/verification/taxforms/get` returns the information collected from forms that were used to verify an end user''s income. It can be called once the status of the verification has been set to `VERIFICATION_STATUS_PROCESSING_COMPLETE`, as reported by the `INCOME: verification_status` webhook. Attempting to call the endpoint before verification has been completed will result in an error.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/get` instead.",
    deprecated: true,
  })
  .input(IncomeVerificationTaxformsGetRequestSchema)
  .output(IncomeVerificationTaxformsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

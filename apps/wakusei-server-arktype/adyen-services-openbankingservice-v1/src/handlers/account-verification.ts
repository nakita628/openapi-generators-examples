import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountVerificationReportResponseSchema,
  AccountVerificationRoutesRequestSchema,
  AccountVerificationRoutesResponseSchema,
} from '../components'

export const getAccountVerificationReportsCode = os
  .route({
    method: 'GET',
    path: '/accountVerification/reports/{code}',
    tags: ['Account Verification'],
    summary: 'Get account verification report',
    description:
      'Get the account verification report using a unique code from a successful open banking connection. This report provides identity verification and bank account details.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    type({
      code: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(AccountVerificationReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountVerificationRoutes = os
  .route({
    method: 'POST',
    path: '/accountVerification/routes',
    tags: ['Account Verification'],
    summary: 'Create routes for account verification',
    description:
      'Create a list of routes for verifying bank accounts of third-party individuals. Successful connections generate a unique code used for requesting bank reports and verifying identity.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(AccountVerificationRoutesRequestSchema)
  .output(AccountVerificationRoutesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

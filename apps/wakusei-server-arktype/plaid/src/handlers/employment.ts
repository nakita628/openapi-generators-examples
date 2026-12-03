import { os } from '@orpc/server'
import {
  EmploymentVerificationGetRequestSchema,
  EmploymentVerificationGetResponseSchema,
} from '../components'

export const postEmploymentVerificationGet = os
  .route({
    method: 'POST',
    path: '/employment/verification/get',
    tags: ['plaid'],
    summary: "(Deprecated) Retrieve a summary of an individual's employment information",
    description:
      '`/employment/verification/get` returns a list of employments through a user payroll that was verified by an end user.\n\nThis endpoint has been deprecated; new integrations should use `/credit/employment/get` instead.',
    deprecated: true,
  })
  .input(EmploymentVerificationGetRequestSchema)
  .output(EmploymentVerificationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

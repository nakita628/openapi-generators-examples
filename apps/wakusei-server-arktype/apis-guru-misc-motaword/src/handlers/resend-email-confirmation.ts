import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationStatusSchema } from '../components'

export const postResendEmailConfirmation = os
  .route({
    method: 'POST',
    path: '/resend-email-confirmation',
    tags: ['User'],
    summary: 'Sends email confirmation email for current user',
    successDescription:
      'When confirmation email is sent, status is `success`, or `already_confirmed` when user has already confirmed their email address.',
  })
  .output(type(OperationStatusSchema).and(type({ 'status?': "'success' | 'already_confirmed'" })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

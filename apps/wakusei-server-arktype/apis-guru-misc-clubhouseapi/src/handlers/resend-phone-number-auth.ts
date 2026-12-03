import { os } from '@orpc/server'
import { type } from 'arktype'

export const postResendPhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/resend_phone_number_auth',
    summary: 'Resend phone number auth.',
    successDescription: 'success',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

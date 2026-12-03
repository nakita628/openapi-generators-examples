import { os } from '@orpc/server'
import * as v from 'valibot'

export const postResendPhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/resend_phone_number_auth',
    summary: 'Resend phone number auth.',
    successDescription: 'success',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const postResendPhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/resend_phone_number_auth',
    summary: 'Resend phone number auth.',
    successDescription: 'success',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

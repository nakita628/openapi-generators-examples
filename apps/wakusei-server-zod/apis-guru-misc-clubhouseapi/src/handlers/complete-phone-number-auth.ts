import { os } from '@orpc/server'
import * as z from 'zod'

export const postCompletePhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/complete_phone_number_auth',
    summary: 'Call phone number auth.',
    successDescription: 'success',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

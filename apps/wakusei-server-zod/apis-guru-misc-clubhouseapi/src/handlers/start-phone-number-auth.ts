import { os } from '@orpc/server'
import * as z from 'zod'

export const postStartPhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/start_phone_number_auth',
    summary: 'Starts phone number auth.',
    successDescription: 'success',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

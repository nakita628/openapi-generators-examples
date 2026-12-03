import { os } from '@orpc/server'
import * as v from 'valibot'

export const postStartPhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/start_phone_number_auth',
    summary: 'Starts phone number auth.',
    successDescription: 'success',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

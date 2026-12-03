import { os } from '@orpc/server'
import { type } from 'arktype'

export const postStartPhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/start_phone_number_auth',
    summary: 'Starts phone number auth.',
    successDescription: 'success',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

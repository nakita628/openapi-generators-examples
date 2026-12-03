import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCompletePhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/complete_phone_number_auth',
    summary: 'Call phone number auth.',
    successDescription: 'success',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

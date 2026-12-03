import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCallPhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/call_phone_number_auth',
    summary: 'Call phone number auth.',
    successDescription: 'success',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const postCallPhoneNumberAuth = os
  .route({
    method: 'POST',
    path: '/call_phone_number_auth',
    summary: 'Call phone number auth.',
    successDescription: 'success',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

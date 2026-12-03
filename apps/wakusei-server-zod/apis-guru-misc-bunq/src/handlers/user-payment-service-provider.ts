import { os } from '@orpc/server'
import * as z from 'zod'
import { UserPaymentServiceProviderReadSchema } from '../components'

export const getUserPaymentServiceProviderItemId = os
  .route({
    method: 'GET',
    path: '/user-payment-service-provider/{itemId}',
    tags: ['user-payment-service-provider'],
    description: 'Used to view UserPaymentServiceProvider for session creation.',
    successDescription: 'Used to view UserPaymentServiceProvider for session creation.',
  })
  .input(
    z.object({
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(UserPaymentServiceProviderReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

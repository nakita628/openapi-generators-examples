import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(UserPaymentServiceProviderReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

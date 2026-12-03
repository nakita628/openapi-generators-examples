import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(UserPaymentServiceProviderReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

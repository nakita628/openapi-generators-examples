import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  PaymentServiceProviderCredentialSchema,
} from '../components'

export const postPaymentServiceProviderCredential = os
  .route({
    method: 'POST',
    path: '/payment-service-provider-credential',
    tags: ['payment-service-provider-credential'],
    description: 'Register a Payment Service Provider and provide credentials',
    successDescription: 'Register a Payment Service Provider and provide credentials',
  })
  .input(PaymentServiceProviderCredentialSchema)
  .output(PaymentServiceProviderCredentialCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentServiceProviderCredentialItemId = os
  .route({
    method: 'GET',
    path: '/payment-service-provider-credential/{itemId}',
    tags: ['payment-service-provider-credential'],
    description: 'Register a Payment Service Provider and provide credentials',
    successDescription: 'Register a Payment Service Provider and provide credentials',
  })
  .input(
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaymentServiceProviderCredentialReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

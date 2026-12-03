import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  PaymentServiceProviderCredentialSchema,
} from '../components'

export const getPaymentServiceProviderCredentialItemId = os
  .route({
    method: 'GET',
    path: '/payment-service-provider-credential/{itemId}',
    tags: ['payment-service-provider-credential'],
    description: 'Register a Payment Service Provider and provide credentials',
    successDescription: 'Register a Payment Service Provider and provide credentials',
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
  .output(PaymentServiceProviderCredentialReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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

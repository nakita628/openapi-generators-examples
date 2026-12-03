import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PaymentServiceProviderCredentialReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

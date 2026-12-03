import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentMethodSchema, PaymentMethodsSchema, PostPaymentMethodsSchema } from '../components'

export const getPaymentMethods = os
  .route({ method: 'GET', path: '/paymentMethods', successDescription: '200 response' })
  .input(
    z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
  )
  .output(PaymentMethodsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentMethods = os
  .route({ method: 'POST', path: '/paymentMethods', successDescription: '200 response' })
  .input(PostPaymentMethodsSchema)
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentMethodsPaymentMethodId = os
  .route({
    method: 'GET',
    path: '/paymentMethods/{paymentMethodId}',
    successDescription: '200 response',
  })
  .input(z.object({ paymentMethodId: z.string() }))
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePaymentMethodsPaymentMethodId = os
  .route({
    method: 'DELETE',
    path: '/paymentMethods/{paymentMethodId}',
    successDescription: '200 response',
  })
  .input(z.object({ paymentMethodId: z.string() }))
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentMethodsPaymentMethodId = os
  .route({
    method: 'PATCH',
    path: '/paymentMethods/{paymentMethodId}',
    successDescription: '200 response',
  })
  .input(
    z.object({
      paymentMethodId: z.string(),
      description: z.string().max(4096).nullable().exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
      stripeSetupIntentSecret: z.string().min(1).exactOptional(),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

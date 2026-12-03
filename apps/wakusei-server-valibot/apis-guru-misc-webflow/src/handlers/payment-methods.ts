import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaymentMethodSchema, PaymentMethodsSchema, PostPaymentMethodsSchema } from '../components'

export const getPaymentMethods = os
  .route({ method: 'GET', path: '/paymentMethods', successDescription: '200 response' })
  .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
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
  .input(v.object({ paymentMethodId: v.string() }))
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePaymentMethodsPaymentMethodId = os
  .route({
    method: 'DELETE',
    path: '/paymentMethods/{paymentMethodId}',
    successDescription: '200 response',
  })
  .input(v.object({ paymentMethodId: v.string() }))
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentMethodsPaymentMethodId = os
  .route({
    method: 'PATCH',
    path: '/paymentMethods/{paymentMethodId}',
    successDescription: '200 response',
  })
  .input(
    v.object({
      paymentMethodId: v.string(),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      stripeSetupIntentSecret: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

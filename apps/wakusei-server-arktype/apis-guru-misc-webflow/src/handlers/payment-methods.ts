import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaymentMethodSchema, PaymentMethodsSchema, PostPaymentMethodsSchema } from '../components'

export const getPaymentMethods = os
  .route({ method: 'GET', path: '/paymentMethods', successDescription: '200 response' })
  .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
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
  .input(type({ paymentMethodId: type('string') }))
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePaymentMethodsPaymentMethodId = os
  .route({
    method: 'DELETE',
    path: '/paymentMethods/{paymentMethodId}',
    successDescription: '200 response',
  })
  .input(type({ paymentMethodId: type('string') }))
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentMethodsPaymentMethodId = os
  .route({
    method: 'PATCH',
    path: '/paymentMethods/{paymentMethodId}',
    successDescription: '200 response',
  })
  .input(
    type({
      paymentMethodId: type('string'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'stripeSetupIntentSecret?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

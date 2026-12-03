import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentProviderSchema } from '../components'

export const getPaymentsAssetsPayButtonTokenButtonPng = os
  .route({
    method: 'GET',
    path: '/payments/assets/pay_button/{token}/button.png',
    tags: ['all', 'payments'],
    successDescription: 'Status 200',
  })
  .input(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsCouponsName = os
  .route({
    method: 'GET',
    path: '/payments/coupons/{name}',
    tags: ['all', 'payments'],
    successDescription: 'getCoupon',
  })
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsProviders = os
  .route({
    method: 'GET',
    path: '/payments/providers',
    tags: ['all', 'payments'],
    successDescription: 'getAvailablePaymentProviders',
  })
  .output(z.array(PaymentProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsTokensStripe = os
  .route({
    method: 'GET',
    path: '/payments/tokens/stripe',
    tags: ['all', 'payments'],
    successDescription: 'getStripeToken',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsBidEndStripe = os
  .route({
    method: 'POST',
    path: '/payments/{bid}/end/stripe',
    tags: ['all', 'payments'],
    successDescription: 'endPaymentWithStripe',
  })
  .input(z.object({ bid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

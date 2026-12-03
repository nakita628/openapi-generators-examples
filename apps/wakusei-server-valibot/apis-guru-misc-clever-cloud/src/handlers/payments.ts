import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaymentProviderSchema } from '../components'

export const getPaymentsAssetsPayButtonTokenButtonPng = os
  .route({
    method: 'GET',
    path: '/payments/assets/pay_button/{token}/button.png',
    tags: ['all', 'payments'],
    successDescription: 'Status 200',
  })
  .input(v.object({ token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsCouponsName = os
  .route({
    method: 'GET',
    path: '/payments/coupons/{name}',
    tags: ['all', 'payments'],
    successDescription: 'getCoupon',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsProviders = os
  .route({
    method: 'GET',
    path: '/payments/providers',
    tags: ['all', 'payments'],
    successDescription: 'getAvailablePaymentProviders',
  })
  .output(v.array(PaymentProviderSchema))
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
  .input(v.object({ bid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

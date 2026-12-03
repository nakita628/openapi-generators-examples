import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaymentProviderSchema } from '../components'

export const getPaymentsAssetsPayButtonTokenButtonPng = os
  .route({
    method: 'GET',
    path: '/payments/assets/pay_button/{token}/button.png',
    tags: ['all', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsCouponsName = os
  .route({
    method: 'GET',
    path: '/payments/coupons/{name}',
    tags: ['all', 'payments'],
    successDescription: 'getCoupon',
  })
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsProviders = os
  .route({
    method: 'GET',
    path: '/payments/providers',
    tags: ['all', 'payments'],
    successDescription: 'getAvailablePaymentProviders',
  })
  .output(type(PaymentProviderSchema).array())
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
  .input(type({ bid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import {
  BalanceCheckRequestSchema,
  BalanceCheckResponseSchema,
  PaymentMethodsRequestSchema,
  PaymentMethodsResponseSchema,
} from '../components'

export const postPaymentMethods = os
  .route({
    method: 'POST',
    path: '/paymentMethods',
    tags: ['Payments'],
    summary: 'Get a list of available payment methods',
    description:
      'Retrieves the list of available payment methods for the transaction, based on the transaction information like amount, country, and currency.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PaymentMethodsRequestSchema)
  .output(PaymentMethodsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentMethodsBalance = os
  .route({
    method: 'POST',
    path: '/paymentMethods/balance',
    tags: ['Orders'],
    summary: 'Get the balance of a gift card',
    description:
      "Retrieves the balance remaining on a shopper's gift card. To check a gift card's balance, make a POST `/paymentMethods/balance` call and include the gift card's details inside a `paymentMethod` object.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(BalanceCheckRequestSchema)
  .output(BalanceCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

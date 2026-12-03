import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CheckoutGetResponseSchema,
  CheckoutUpdateResponseSchema,
  GetAvailableFulfilmentTimesResponseSchema,
} from '../components'

export const getCheckoutTenantCheckoutId = os
  .route({
    method: 'GET',
    path: '/checkout/{tenant}/{checkoutId}',
    tags: ['Checkout', 'publicly-accessible'],
    summary: 'Get Checkout',
    description:
      'Get the details required to fulfil an order, which includes:\n  - The restaurant selling the items to be purchased\n  - The customer making the purchase\n  - How, where and when the items will be received by the customer\n  - Instructions about the order\n',
    successDescription: 'OK : Request has succeeded.',
  })
  .input(type({ tenant: type('string'), checkoutId: type('string') }))
  .output(CheckoutGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCheckoutTenantCheckoutId = os
  .route({
    method: 'PATCH',
    path: '/checkout/{tenant}/{checkoutId}',
    tags: ['Checkout', 'publicly-accessible'],
    summary: 'Update Checkout',
    description:
      'Update the details required to fulfil an order, which includes:\n  - The customer making the purchase\n  - Where and when the items will be received by the customer\n  - Instructions about the order\n',
    successDescription: 'OK : Request has succeeded.',
  })
  .input(type({ tenant: type('string'), checkoutId: type('string') }))
  .output(CheckoutUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCheckoutTenantCheckoutIdFulfilmentAvailabletimes = os
  .route({
    method: 'GET',
    path: '/checkout/{tenant}/{checkoutId}/fulfilment/availabletimes',
    tags: ['Checkout', 'publicly-accessible'],
    summary: 'Get Available Fulfilment Times',
    description: 'Gets a collection of times for when an order can be fulfilled.',
    successDescription: 'OK : Request has succeeded.',
  })
  .input(type({ tenant: type('string'), checkoutId: type('string') }))
  .output(GetAvailableFulfilmentTimesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderListSchema, OrderSchema } from '../components'

export const getV1Orders = os
  .route({
    method: 'GET',
    path: '/v1/orders',
    tags: ['v1'],
    summary:
      'Retrieve a list of orders for the authenticated shopper. Only one filter may be used at a time',
    description:
      '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
    successDescription: 'Request was successful',
  })
  .input(
    type({
      'periodStart?': type('string'),
      'periodEnd?': type('string'),
      'domain?': type('string'),
      'productGroupId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'paymentProfileId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parentOrderId?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'sort?': type(
        "'createdAt' | '-createdAt' | 'orderId' | '-orderId' | 'pricing.total' | '-pricing.total'",
      ),
    }),
  )
  .output(OrderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrdersOrderId = os
  .route({
    method: 'GET',
    path: '/v1/orders/{orderId}',
    tags: ['v1'],
    summary: 'Retrieve details for specified order',
    description:
      '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
    successDescription: 'Request was successful',
  })
  .input(type({ orderId: type('string') }))
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

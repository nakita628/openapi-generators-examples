import { oc } from '@orpc/contract'
import * as z from 'zod'
import { OrderListSchema, OrderSchema } from './components'

export const contract = {
  getV1Orders: oc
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
      z.object({
        periodStart: z.string().exactOptional(),
        periodEnd: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        productGroupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        paymentProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parentOrderId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(25)
          .exactOptional(),
        sort: z
          .enum([
            'createdAt',
            '-createdAt',
            'orderId',
            '-orderId',
            'pricing.total',
            '-pricing.total',
          ])
          .default('-createdAt')
          .exactOptional(),
      }),
    )
    .output(OrderListSchema),
  getV1OrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/orders/{orderId}',
      tags: ['v1'],
      summary: 'Retrieve details for specified order',
      description:
        '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
      successDescription: 'Request was successful',
    })
    .input(z.object({ orderId: z.string() }))
    .output(OrderSchema),
}

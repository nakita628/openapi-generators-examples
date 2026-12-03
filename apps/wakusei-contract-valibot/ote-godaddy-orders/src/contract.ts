import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        periodStart: v.optional(v.string()),
        periodEnd: v.optional(v.string()),
        domain: v.optional(v.string()),
        productGroupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        paymentProfileId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parentOrderId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        sort: v.optional(
          v.optional(
            v.picklist([
              'createdAt',
              '-createdAt',
              'orderId',
              '-orderId',
              'pricing.total',
              '-pricing.total',
            ]),
            '-createdAt',
          ),
        ),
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
    .input(v.object({ orderId: v.string() }))
    .output(OrderSchema),
}

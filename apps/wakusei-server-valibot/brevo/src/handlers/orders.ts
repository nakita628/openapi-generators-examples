import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrderSchema } from '../components'

export const getOrders = os
  .route({
    method: 'GET',
    path: '/orders',
    tags: ['Ecommerce'],
    summary: 'Get order details',
    description: 'Get all the orders',
    successDescription: 'orders fetched successfully',
  })
  .input(
    v.object({
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(100n),
          ),
          '50',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      secondarySortByModifiedAt: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      modifiedSince: v.optional(v.string()),
      createdSince: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersStatus = os
  .route({
    method: 'POST',
    path: '/orders/status',
    tags: ['Ecommerce'],
    summary: 'Managing the status of the order',
    description: 'Manages the transactional status of the order',
    successStatus: 204,
    successDescription: 'Order Event posted',
  })
  .input(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersStatusBatch = os
  .route({
    method: 'POST',
    path: '/orders/status/batch',
    tags: ['Ecommerce'],
    summary: 'Create orders in batch',
    description: 'Create multiple orders at one time instead of one order at a time',
    successStatus: 202,
    successDescription: 'batch id created',
  })
  .input(
    v.object({
      historical: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
        ),
        v.metadata({ examples: [true] }),
      ),
      notifyUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('Webhook URL to receive the status of the batch request'),
          v.metadata({ examples: ['https://en.wikipedia.org/wiki/Webhook'] }),
        ),
      ),
      orders: v.pipe(v.array(OrderSchema), v.description('array of order objects')),
    }),
  )
  .output(
    v.object({
      batchId: v.pipe(
        v.number(),
        v.description('Batch ID of the request'),
        v.metadata({ examples: ['1'] }),
      ),
      count: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of orders'),
          v.metadata({ examples: [17655] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

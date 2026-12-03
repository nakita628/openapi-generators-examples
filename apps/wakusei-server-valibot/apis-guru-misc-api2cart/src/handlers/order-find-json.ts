import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrderSchema } from '../components'

export const getOrderFindJson = os
  .route({
    method: 'GET',
    path: '/order.find.json',
    tags: ['order'],
    description:
      'This method is deprecated and won\'t be supported in the future. Please use "order.list" instead.',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      customer_id: v.optional(v.string()),
      customer_email: v.optional(v.string()),
      order_status: v.optional(v.string()),
      start: v.optional(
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
      count: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      params: v.optional(
        v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
      ),
      exclude: v.optional(v.string()),
      created_to: v.optional(v.string()),
      created_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      financial_status: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ order: v.array(OrderSchema) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

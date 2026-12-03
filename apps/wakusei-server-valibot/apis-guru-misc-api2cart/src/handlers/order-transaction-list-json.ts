import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseOrderTransactionListSchema } from '../components'

export const getOrderTransactionListJson = os
  .route({
    method: 'GET',
    path: '/order.transaction.list.json',
    tags: ['order'],
    description: 'Retrieve list of order transaction',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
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
      order_ids: v.string(),
      store_id: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'id,order_id,amount,description')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      page_cursor: v.optional(v.string()),
    }),
  )
  .output(ModelResponseOrderTransactionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

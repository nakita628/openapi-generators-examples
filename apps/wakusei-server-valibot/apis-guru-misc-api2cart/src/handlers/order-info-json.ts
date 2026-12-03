import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrderSchema } from '../components'

export const getOrderInfoJson = os
  .route({
    method: 'GET',
    path: '/order.info.json',
    tags: ['order'],
    description: 'Info about a specific order by ID',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      order_id: v.optional(v.string()),
      id: v.optional(v.string()),
      params: v.optional(
        v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
      ),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
      enable_cache: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: OrderSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

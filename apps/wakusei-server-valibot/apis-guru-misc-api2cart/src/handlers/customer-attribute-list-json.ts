import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseCustomerAttributeListSchema } from '../components'

export const getCustomerAttributeListJson = os
  .route({
    method: 'GET',
    path: '/customer.attribute.list.json',
    tags: ['customer'],
    description: 'Get attributes for specific customer',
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
      page_cursor: v.optional(v.string()),
      customer_id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'force_all')),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  )
  .output(ModelResponseCustomerAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

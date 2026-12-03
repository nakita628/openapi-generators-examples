import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseCustomerListSchema } from '../components'

export const getCustomerListJson = os
  .route({
    method: 'GET',
    path: '/customer.list.json',
    tags: ['customer'],
    description: 'Get list of customers from store.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      page_cursor: v.optional(v.string()),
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
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'id,email,first_name,last_name')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      group_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
      customer_list_id: v.optional(v.string()),
      avail: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ModelResponseCustomerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseCustomerGroupListSchema } from '../components'

export const getCustomerGroupListJson = os
  .route({
    method: 'GET',
    path: '/customer.group.list.json',
    tags: ['customer'],
    description: 'Get list of customers groups.',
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
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      group_ids: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'id,name,additional_fields')),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  )
  .output(ModelResponseCustomerGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

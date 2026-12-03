import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseCartMetaDataListSchema } from '../components'

export const getCartMetaDataListJson = os
  .route({
    method: 'GET',
    path: '/cart.meta_data.list.json',
    tags: ['cart'],
    description: 'Get entity meta data',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      entity_id: v.string(),
      entity: v.optional(v.optional(v.string(), 'product')),
      store_id: v.optional(v.string()),
      key: v.optional(v.string()),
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
      params: v.optional(v.optional(v.string(), 'key,value')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  )
  .output(ModelResponseCartMetaDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

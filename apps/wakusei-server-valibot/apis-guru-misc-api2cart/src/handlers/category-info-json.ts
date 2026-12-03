import { os } from '@orpc/server'
import * as v from 'valibot'
import { CategorySchema } from '../components'

export const getCategoryInfoJson = os
  .route({
    method: 'GET',
    path: '/category.info.json',
    tags: ['category'],
    description: 'Get category info about category ID*** or specify other category ID.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      params: v.optional(v.optional(v.string(), 'id,parent_id,name,description')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: CategorySchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

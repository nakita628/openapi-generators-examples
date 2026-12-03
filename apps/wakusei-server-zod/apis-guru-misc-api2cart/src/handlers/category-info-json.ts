import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string(),
      params: z.string().default('id,parent_id,name,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: CategorySchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { StoreAttributeSchema } from '../components'

export const getAttributeInfoJson = os
  .route({
    method: 'GET',
    path: '/attribute.info.json',
    tags: ['attribute'],
    description: 'Get attribute info',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: StoreAttributeSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

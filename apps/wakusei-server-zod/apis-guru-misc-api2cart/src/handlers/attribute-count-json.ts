import { os } from '@orpc/server'
import * as z from 'zod'

export const getAttributeCountJson = os
  .route({
    method: 'GET',
    path: '/attribute.count.json',
    tags: ['attribute'],
    description: 'Get attributes count',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      type: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      visible: z.stringbool().exactOptional(),
      required: z.stringbool().exactOptional(),
      system: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ attributes_count: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

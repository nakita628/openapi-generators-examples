import { os } from '@orpc/server'
import * as z from 'zod'
import { TaxClassSchema } from '../components'

export const getTaxClassInfoJson = os
  .route({
    method: 'GET',
    path: '/tax.class.info.json',
    tags: ['tax'],
    description: 'Get info about tax',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      tax_class_id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('tax_class_id,name,avail').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: TaxClassSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

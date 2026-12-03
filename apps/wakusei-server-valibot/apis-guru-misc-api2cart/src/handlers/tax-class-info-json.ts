import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      tax_class_id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'tax_class_id,name,avail')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: TaxClassSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetExchanges200ResponseSchema, TypeEnumSchema } from '../components'

export const getExchanges = os
  .route({
    method: 'GET',
    path: '/exchanges',
    tags: ['reference_data'],
    summary: 'Exchanges',
    description:
      'The exchanges endpoint provides a comprehensive list of all available equity exchanges. It returns an array containing detailed information about each exchange, such as exchange code, name, country, and timezone. This data is updated daily.',
  })
  .input(
    z.object({
      type: TypeEnumSchema.exactOptional(),
      name: z.string().exactOptional(),
      code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      show_plan: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GetExchanges200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

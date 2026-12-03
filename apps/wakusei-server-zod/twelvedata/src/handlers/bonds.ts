import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetBonds200ResponseSchema } from '../components'

export const getBonds = os
  .route({
    method: 'GET',
    path: '/bonds',
    tags: ['reference_data'],
    summary: 'Fixed income',
    description:
      'The fixed income endpoint provides a daily updated list of available bonds. It returns an array containing detailed information about each bond, including identifiers, names, and other relevant attributes.',
  })
  .input(
    z.object({
      symbol: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      show_plan: z.stringbool().default(false).exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(GetBonds200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

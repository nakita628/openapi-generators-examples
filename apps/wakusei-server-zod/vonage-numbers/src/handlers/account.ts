import { os } from '@orpc/server'
import * as z from 'zod'
import { CountrySchema, InboundNumbersSchema } from '../components'

export const getAccountNumbers = os
  .route({
    method: 'GET',
    path: '/account/numbers',
    summary: 'List the numbers you own',
    description: 'Retrieve all the inbound numbers associated with your Vonage account.',
  })
  .input(
    z.object({
      application_id: z.string().exactOptional(),
      has_application: z.stringbool().exactOptional(),
      country: CountrySchema.exactOptional(),
      pattern: z.string().exactOptional(),
      search_pattern: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2)]),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(10)
        .exactOptional(),
      index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(InboundNumbersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

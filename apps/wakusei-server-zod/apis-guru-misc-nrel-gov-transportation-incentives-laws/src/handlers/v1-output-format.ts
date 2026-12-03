import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1OutputFormat = os
  .route({
    method: 'GET',
    path: '/v1.{output_format}',
    summary: 'Return a full list of laws and incentives that match your query.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      output_format: z.enum(['json', 'xml', 'csv']).default('json'),
      api_key: z.string().default('DEMO_KEY'),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      jurisdiction: z.string().exactOptional(),
      technology: z.string().exactOptional(),
      incentive_type: z.string().exactOptional(),
      regulation_type: z.string().exactOptional(),
      user_type: z.string().exactOptional(),
      poc: z.stringbool().default(false).exactOptional(),
      recent: z.stringbool().default(false).exactOptional(),
      expired: z.stringbool().default(false).exactOptional(),
      law_type: z.string().exactOptional(),
      keyword: z.string().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

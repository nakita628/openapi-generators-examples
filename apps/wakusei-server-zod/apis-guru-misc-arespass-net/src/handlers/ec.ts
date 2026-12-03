import { os } from '@orpc/server'
import * as z from 'zod'
import { EcSchema } from '../components'

export const getEc = os
  .route({
    method: 'GET',
    path: '/ec',
    summary:
      'The entropy calculator - alias ec -, analyzes a password and calculates its entropy.\n\nEntropy calculator requests are billed.\n',
    successDescription: 'The password analysis, including the calculated entropy.',
  })
  .input(
    z.object({
      password: z.string(),
      outputFormat: z.string().exactOptional(),
      penalty: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      reqId: z.string().exactOptional(),
    }),
  )
  .output(EcSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

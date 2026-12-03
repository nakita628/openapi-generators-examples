import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      password: v.string(),
      outputFormat: v.optional(v.string()),
      penalty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      reqId: v.optional(v.string()),
    }),
  )
  .output(EcSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

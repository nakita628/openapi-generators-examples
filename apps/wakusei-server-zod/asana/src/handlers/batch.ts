import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchRequestSchema, BatchResponseSchema } from '../components'

export const postBatch = os
  .route({
    method: 'POST',
    path: '/batch',
    tags: ['Batch API'],
    summary: 'Submit parallel requests',
    description: "Make multiple requests in parallel to Asana's API.",
    successDescription: 'Successfully completed the requested batch API operations.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['body', 'headers', 'status_code'])),
          ),
        )
        .exactOptional(),
      data: BatchRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(BatchResponseSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

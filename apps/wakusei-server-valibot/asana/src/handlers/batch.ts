import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['body', 'headers', 'status_code'])),
        ),
      ),
      data: v.optional(BatchRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: v.array(BatchResponseSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

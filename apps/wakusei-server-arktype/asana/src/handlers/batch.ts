import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'body' | 'headers' | 'status_code'").array(),
        ),
      ),
      'data?': BatchRequestSchema,
    }),
  )
  .output(type({ 'data?': type(BatchResponseSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

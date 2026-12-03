import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArrayOfBatchSchema, BatchSchema } from '../components'

export const getBatch = os
  .route({ method: 'GET', path: '/batch', description: 'Get your batches' })
  .output(ArrayOfBatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBatch = os
  .route({
    method: 'POST',
    path: '/batch',
    description:
      'Create batch. Batch is then being processed until all provided items have been completed. At any time it can be `get` to provide current status with results optionally.',
  })
  .input(
    v.object({
      domains: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
      ),
      operation: v.picklist(['whois', 'check']),
      options: v.optional(
        v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) })),
      ),
    }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchId = os
  .route({ method: 'GET', path: '/batch/{id}', description: 'Get batch' })
  .input(v.object({ id: v.string() }))
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBatchId = os
  .route({ method: 'DELETE', path: '/batch/{id}', description: 'Delete batch' })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

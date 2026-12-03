import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      domains: 'string[]',
      operation: "'whois' | 'check'",
      'options?': type({ 'format?': "'raw' | 'formatted' | 'json'" }),
    }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchId = os
  .route({ method: 'GET', path: '/batch/{id}', description: 'Get batch' })
  .input(type({ id: type('string') }))
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBatchId = os
  .route({ method: 'DELETE', path: '/batch/{id}', description: 'Delete batch' })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

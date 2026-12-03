import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      domains: z.array(z.string()).meta({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
      operation: z.enum(['whois', 'check']),
      options: z
        .object({ format: z.enum(['raw', 'formatted', 'json']).exactOptional() })
        .exactOptional(),
    }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchId = os
  .route({ method: 'GET', path: '/batch/{id}', description: 'Get batch' })
  .input(z.object({ id: z.string() }))
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBatchId = os
  .route({ method: 'DELETE', path: '/batch/{id}', description: 'Delete batch' })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

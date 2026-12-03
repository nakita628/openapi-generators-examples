import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchSchema } from '../components'

export const getBatchesId = os
  .route({
    method: 'GET',
    path: '/batches/{id}',
    tags: ['Batches'],
    summary: 'Retrieve a Batch',
    description: 'Returns a Batch',
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBatchesId = os
  .route({
    method: 'DELETE',
    path: '/batches/{id}',
    tags: ['Batches'],
    summary: 'Delete the Batch',
    description: 'Deletes the Batch.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    z.object({
      id: z.uuid(),
      remove_associated_instances: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

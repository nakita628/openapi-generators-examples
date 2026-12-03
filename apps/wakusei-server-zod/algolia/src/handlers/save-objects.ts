import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchResponseSchema } from '../components'

export const getSaveObjects = os
  .route({
    method: 'GET',
    path: '/saveObjects',
    tags: ['search'],
    summary: 'Saves the given array of objects in the given index',
    description:
      'Helper: Saves the given array of objects in the given index. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objects each.\n',
  })
  .input(
    z.object({
      indexName: z.string(),
      objects: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.object({})),
      ),
      waitForTasks: z.stringbool().default(false).exactOptional(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1000)
        .exactOptional(),
      requestOptions: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(BatchResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

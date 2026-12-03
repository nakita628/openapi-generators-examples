import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchResponseSchema } from '../components'

export const postPartialUpdateObjects = os
  .route({
    method: 'POST',
    path: '/partialUpdateObjects',
    tags: ['search'],
    summary:
      'Replaces object content of all the given objects according to their respective `objectID` field',
    description:
      'Helper: Replaces object content of all the given objects according to their respective `objectID` field. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objects each.\n',
  })
  .input(
    z.object({
      indexName: z.string(),
      objects: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.object({})),
      ),
      createIfNotExists: z.stringbool().default(false).exactOptional(),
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

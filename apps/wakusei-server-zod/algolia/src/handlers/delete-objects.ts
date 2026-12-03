import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchResponseSchema } from '../components'

export const postDeleteObjects = os
  .route({
    method: 'POST',
    path: '/deleteObjects',
    tags: ['search'],
    summary: 'Deletes every records for the given objectIDs',
    description:
      'Helper: Deletes every records for the given objectIDs. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objectIDs each.\n',
  })
  .input(
    z.object({
      indexName: z.string(),
      objectIDs: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      waitForTasks: z.stringbool().exactOptional(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      requestOptions: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(BatchResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

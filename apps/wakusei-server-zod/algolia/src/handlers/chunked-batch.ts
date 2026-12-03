import { os } from '@orpc/server'
import * as z from 'zod'
import { ActionSchema, BatchResponseSchema } from '../components'

export const getChunkedBatch = os
  .route({
    method: 'GET',
    path: '/chunkedBatch',
    tags: ['search'],
    summary: 'Replace all records in an index',
    description:
      'Helper: Chunks the given `objects` list in subset of 1000 elements max in order to make it fit in `batch` requests.\n',
  })
  .input(
    z.object({
      indexName: z.string(),
      objects: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.object({})),
      ),
      action: ActionSchema.exactOptional(),
      waitForTasks: z.stringbool().exactOptional(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(BatchResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

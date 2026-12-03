import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      indexName: v.string(),
      objectIDs: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      waitForTasks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      batchSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      requestOptions: v.optional(v.object({})),
    }),
  )
  .output(v.array(BatchResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

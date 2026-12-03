import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      indexName: v.string(),
      objects: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.object({})),
      ),
      action: v.optional(ActionSchema),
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
    }),
  )
  .output(v.array(BatchResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

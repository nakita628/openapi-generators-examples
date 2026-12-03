import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      indexName: v.string(),
      objects: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.object({})),
      ),
      waitForTasks: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      batchSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      requestOptions: v.optional(v.object({})),
    }),
  )
  .output(v.array(BatchResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

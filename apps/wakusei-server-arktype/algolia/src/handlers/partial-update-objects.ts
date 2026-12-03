import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      indexName: type('string'),
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestOptions?': type({}),
    }),
  )
  .output(type(BatchResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

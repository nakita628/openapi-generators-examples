import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      indexName: type('string'),
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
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

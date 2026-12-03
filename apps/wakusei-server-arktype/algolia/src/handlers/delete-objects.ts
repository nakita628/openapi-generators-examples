import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      indexName: type('string'),
      objectIDs: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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

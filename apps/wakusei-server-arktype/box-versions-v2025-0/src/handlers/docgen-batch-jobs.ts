import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocGenJobsSchema } from '../components'

export const getDocgenBatchJobsBatchId = os
  .route({
    method: 'GET',
    path: '/docgen_batch_jobs/{batch_id}',
    tags: ['Box Doc Gen'],
    summary: 'Get Box Doc Gen jobs by batch ID',
    description: 'Lists Box Doc Gen jobs in a batch.',
    successDescription: 'Returns a list of Box Doc Gen jobs in a Box Doc Gen batch.',
  })
  .input(
    type({
      batch_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(DocGenJobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

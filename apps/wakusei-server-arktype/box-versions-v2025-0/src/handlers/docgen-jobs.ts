import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocGenJobSchema, DocGenJobsFullSchema } from '../components'

export const getDocgenJobsJobId = os
  .route({
    method: 'GET',
    path: '/docgen_jobs/{job_id}',
    tags: ['Box Doc Gen'],
    summary: 'Get Box Doc Gen job by ID',
    description: 'Get details of the Box Doc Gen job.',
    successDescription: 'Details of the Box Doc Gen job.',
  })
  .input(type({ job_id: type('string') }))
  .output(DocGenJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocgenJobs = os
  .route({
    method: 'GET',
    path: '/docgen_jobs',
    tags: ['Box Doc Gen'],
    summary: 'List all Box Doc Gen jobs',
    description: 'Lists all Box Doc Gen jobs for a user.',
    successDescription: 'A list of Box Doc Gen jobs.',
  })
  .input(
    type({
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
  .output(DocGenJobsFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

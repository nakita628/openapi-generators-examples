import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ job_id: v.string() }))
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
    v.object({
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(DocGenJobsFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

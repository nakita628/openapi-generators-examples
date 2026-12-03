import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ job_id: z.string() }))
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
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(DocGenJobsFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

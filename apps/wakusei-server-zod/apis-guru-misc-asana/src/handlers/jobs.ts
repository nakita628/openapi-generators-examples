import { os } from '@orpc/server'
import * as z from 'zod'
import { JobCompactSchema } from '../components'

export const getJobsJobGid = os
  .route({
    method: 'GET',
    path: '/jobs/{job_gid}',
    tags: ['Jobs'],
    summary: 'Get a job by id',
    description: 'Returns the full record for a job.',
    successDescription: 'Successfully retrieved Job.',
  })
  .input(
    z.object({
      job_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: JobCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

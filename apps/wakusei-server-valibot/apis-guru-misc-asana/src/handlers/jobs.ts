import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      job_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: JobCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

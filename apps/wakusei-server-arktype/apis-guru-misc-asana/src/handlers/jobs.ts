import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      job_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': JobCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { JobSchema, JobValidateResponseSchema } from '../components'

export const postValidateJob = os
  .route({ method: 'POST', path: '/validate/job', tags: ['Jobs'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'Job?': JobSchema,
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
    }),
  )
  .output(JobValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

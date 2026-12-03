import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  JobListStubSchema,
  JobRegisterResponseSchema,
  JobSchema,
  JobsParseRequestSchema,
} from '../components'

export const getJobs = os
  .route({ method: 'GET', path: '/jobs', tags: ['Jobs'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(type(JobListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobs = os
  .route({ method: 'POST', path: '/jobs', tags: ['Jobs'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'EnforceIndex?': type('boolean'),
      'EvalPriority?': type('number.integer'),
      'Job?': JobSchema,
      'JobModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Namespace?': type('string'),
      'PolicyOverride?': type('boolean'),
      'PreserveCounts?': type('boolean'),
      'Region?': type('string'),
      'SecretID?': type('string'),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsParse = os
  .route({ method: 'POST', path: '/jobs/parse', tags: ['Jobs'] })
  .input(JobsParseRequestSchema)
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

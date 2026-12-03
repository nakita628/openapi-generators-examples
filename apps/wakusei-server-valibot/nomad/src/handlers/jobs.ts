import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  JobListStubSchema,
  JobRegisterResponseSchema,
  JobSchema,
  JobsParseRequestSchema,
} from '../components'

export const getJobs = os
  .route({ method: 'GET', path: '/jobs', tags: ['Jobs'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(v.array(JobListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobs = os
  .route({ method: 'POST', path: '/jobs', tags: ['Jobs'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      EnforceIndex: v.optional(v.boolean()),
      EvalPriority: v.optional(v.pipe(v.number(), v.integer())),
      Job: v.optional(JobSchema),
      JobModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      Namespace: v.optional(v.string()),
      PolicyOverride: v.optional(v.boolean()),
      PreserveCounts: v.optional(v.boolean()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsParse = os
  .route({ method: 'POST', path: '/jobs/parse', tags: ['Jobs'] })
  .input(JobsParseRequestSchema)
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

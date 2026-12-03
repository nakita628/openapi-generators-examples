import { os } from '@orpc/server'
import * as z from 'zod'
import {
  JobListStubSchema,
  JobRegisterResponseSchema,
  JobSchema,
  JobsParseRequestSchema,
} from '../components'

export const getJobs = os
  .route({ method: 'GET', path: '/jobs', tags: ['Jobs'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(JobListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobs = os
  .route({ method: 'POST', path: '/jobs', tags: ['Jobs'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      EnforceIndex: z.boolean().exactOptional(),
      EvalPriority: z.int().exactOptional(),
      Job: JobSchema.exactOptional(),
      JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Namespace: z.string().exactOptional(),
      PolicyOverride: z.boolean().exactOptional(),
      PreserveCounts: z.boolean().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsParse = os
  .route({ method: 'POST', path: '/jobs/parse', tags: ['Jobs'] })
  .input(JobsParseRequestSchema)
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

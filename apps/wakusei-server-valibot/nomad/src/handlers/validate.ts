import { os } from '@orpc/server'
import * as v from 'valibot'
import { JobSchema, JobValidateResponseSchema } from '../components'

export const postValidateJob = os
  .route({ method: 'POST', path: '/validate/job', tags: ['Jobs'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      Job: v.optional(JobSchema),
      Namespace: v.optional(v.string()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
    }),
  )
  .output(JobValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

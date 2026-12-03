import { os } from '@orpc/server'
import * as z from 'zod'
import { JobSchema, JobValidateResponseSchema } from '../components'

export const postValidateJob = os
  .route({ method: 'POST', path: '/validate/job', tags: ['Jobs'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      Job: JobSchema.exactOptional(),
      Namespace: z.string().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
    }),
  )
  .output(JobValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

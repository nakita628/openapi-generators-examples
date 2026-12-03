import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobSchema, JobValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  postValidateJob: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JobSchema, JobValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  postValidateJob: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          Job: JobSchema,
          Namespace: v.string(),
          Region: v.string(),
          SecretID: v.string(),
        }),
      ),
    )
    .output(JobValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { GetJobRequestSchema, GetJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobRouter = t.router({
  postXAmzTargetAWSGlueGetJob: t.procedure
    .input(GetJobRequestSchema)
    .output(GetJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

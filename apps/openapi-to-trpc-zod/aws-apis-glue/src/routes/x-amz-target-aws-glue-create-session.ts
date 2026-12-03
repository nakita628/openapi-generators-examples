import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSessionRequestSchema, CreateSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateSessionRouter = t.router({
  postXAmzTargetAWSGlueCreateSession: t.procedure
    .input(CreateSessionRequestSchema)
    .output(CreateSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

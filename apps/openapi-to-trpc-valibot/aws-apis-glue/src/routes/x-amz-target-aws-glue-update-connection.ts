import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateConnectionRequestSchema, UpdateConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateConnectionRouter = t.router({
  postXAmzTargetAWSGlueUpdateConnection: t.procedure
    .input(UpdateConnectionRequestSchema)
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

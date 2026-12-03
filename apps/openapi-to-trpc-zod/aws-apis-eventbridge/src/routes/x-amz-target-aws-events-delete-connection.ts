import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConnectionRequestSchema, DeleteConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteConnectionRouter = t.router({
  postXAmzTargetAWSEventsDeleteConnection: t.procedure
    .input(DeleteConnectionRequestSchema)
    .output(DeleteConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

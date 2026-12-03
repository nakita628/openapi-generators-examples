import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConnectionRequestSchema, DeleteConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteConnectionRouter = t.router({
  postXAmzTargetAppRunnerDeleteConnection: t.procedure
    .input(DeleteConnectionRequestSchema)
    .output(DeleteConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

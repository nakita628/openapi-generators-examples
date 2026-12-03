import { initTRPC, TRPCError } from '@trpc/server'
import { PauseServiceRequestSchema, PauseServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerPauseServiceRouter = t.router({
  postXAmzTargetAppRunnerPauseService: t.procedure
    .input(PauseServiceRequestSchema)
    .output(PauseServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

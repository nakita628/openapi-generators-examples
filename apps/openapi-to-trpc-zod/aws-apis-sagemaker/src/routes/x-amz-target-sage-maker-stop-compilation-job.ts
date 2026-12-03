import { initTRPC, TRPCError } from '@trpc/server'
import { StopCompilationJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopCompilationJobRouter = t.router({
  postXAmzTargetSageMakerStopCompilationJob: t.procedure
    .input(StopCompilationJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { SetTaskStatusInputSchema, SetTaskStatusOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineSetTaskStatusRouter = t.router({
  postXAmzTargetDataPipelineSetTaskStatus: t.procedure
    .input(SetTaskStatusInputSchema)
    .output(SetTaskStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

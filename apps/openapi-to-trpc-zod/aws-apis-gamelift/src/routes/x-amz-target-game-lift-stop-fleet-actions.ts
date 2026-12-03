import { initTRPC, TRPCError } from '@trpc/server'
import { StopFleetActionsInputSchema, StopFleetActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStopFleetActionsRouter = t.router({
  postXAmzTargetGameLiftStopFleetActions: t.procedure
    .input(StopFleetActionsInputSchema)
    .output(StopFleetActionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

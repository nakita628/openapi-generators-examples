import { initTRPC, TRPCError } from '@trpc/server'
import { StartFleetActionsInputSchema, StartFleetActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStartFleetActionsRouter = t.router({
  postXAmzTargetGameLiftStartFleetActions: t.procedure
    .input(StartFleetActionsInputSchema)
    .output(StartFleetActionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

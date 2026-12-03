import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopFleetActionsInputSchema, StopFleetActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStopFleetActionsRouter = t.router({
  postXAmzTargetGameLiftStopFleetActions: t.procedure
    .input(Schema.toStandardSchemaV1(StopFleetActionsInputSchema))
    .output(Schema.toStandardSchemaV1(StopFleetActionsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

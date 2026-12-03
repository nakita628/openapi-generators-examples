import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartFleetActionsInputSchema, StartFleetActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStartFleetActionsRouter = t.router({
  postXAmzTargetGameLiftStartFleetActions: t.procedure
    .input(Schema.toStandardSchemaV1(StartFleetActionsInputSchema))
    .output(Schema.toStandardSchemaV1(StartFleetActionsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

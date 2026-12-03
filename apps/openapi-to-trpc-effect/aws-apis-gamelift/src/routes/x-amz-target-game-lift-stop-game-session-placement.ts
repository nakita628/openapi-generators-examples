import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopGameSessionPlacementInputSchema,
  StopGameSessionPlacementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStopGameSessionPlacementRouter = t.router({
  postXAmzTargetGameLiftStopGameSessionPlacement: t.procedure
    .input(Schema.toStandardSchemaV1(StopGameSessionPlacementInputSchema))
    .output(Schema.toStandardSchemaV1(StopGameSessionPlacementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

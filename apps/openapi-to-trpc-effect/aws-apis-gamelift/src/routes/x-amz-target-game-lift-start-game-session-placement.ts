import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartGameSessionPlacementInputSchema,
  StartGameSessionPlacementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStartGameSessionPlacementRouter = t.router({
  postXAmzTargetGameLiftStartGameSessionPlacement: t.procedure
    .input(Schema.toStandardSchemaV1(StartGameSessionPlacementInputSchema))
    .output(Schema.toStandardSchemaV1(StartGameSessionPlacementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

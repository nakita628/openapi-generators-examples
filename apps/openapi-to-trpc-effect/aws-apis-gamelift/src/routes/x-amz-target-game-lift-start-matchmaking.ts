import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartMatchmakingInputSchema, StartMatchmakingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStartMatchmakingRouter = t.router({
  postXAmzTargetGameLiftStartMatchmaking: t.procedure
    .input(Schema.toStandardSchemaV1(StartMatchmakingInputSchema))
    .output(Schema.toStandardSchemaV1(StartMatchmakingOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

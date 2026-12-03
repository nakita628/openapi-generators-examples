import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteMatchmakingRuleSetInputSchema,
  DeleteMatchmakingRuleSetOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteMatchmakingRuleSetRouter = t.router({
  postXAmzTargetGameLiftDeleteMatchmakingRuleSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMatchmakingRuleSetInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteMatchmakingRuleSetOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

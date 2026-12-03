import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMatchmakingRuleSetInputSchema,
  CreateMatchmakingRuleSetOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateMatchmakingRuleSetRouter = t.router({
  postXAmzTargetGameLiftCreateMatchmakingRuleSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMatchmakingRuleSetInputSchema))
    .output(Schema.toStandardSchemaV1(CreateMatchmakingRuleSetOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

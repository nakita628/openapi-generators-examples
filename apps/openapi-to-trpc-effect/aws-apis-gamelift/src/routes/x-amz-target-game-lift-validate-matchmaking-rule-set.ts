import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ValidateMatchmakingRuleSetInputSchema,
  ValidateMatchmakingRuleSetOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftValidateMatchmakingRuleSetRouter = t.router({
  postXAmzTargetGameLiftValidateMatchmakingRuleSet: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateMatchmakingRuleSetInputSchema))
    .output(Schema.toStandardSchemaV1(ValidateMatchmakingRuleSetOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMatchmakingConfigurationInputSchema,
  CreateMatchmakingConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateMatchmakingConfigurationRouter = t.router({
  postXAmzTargetGameLiftCreateMatchmakingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMatchmakingConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(CreateMatchmakingConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

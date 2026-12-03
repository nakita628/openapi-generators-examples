import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMatchmakingConfigurationInputSchema,
  UpdateMatchmakingConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateMatchmakingConfigurationRouter = t.router({
  postXAmzTargetGameLiftUpdateMatchmakingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMatchmakingConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateMatchmakingConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

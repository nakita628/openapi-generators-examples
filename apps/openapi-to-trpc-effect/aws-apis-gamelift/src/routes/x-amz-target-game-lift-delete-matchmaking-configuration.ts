import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteMatchmakingConfigurationInputSchema,
  DeleteMatchmakingConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteMatchmakingConfigurationRouter = t.router({
  postXAmzTargetGameLiftDeleteMatchmakingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMatchmakingConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteMatchmakingConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

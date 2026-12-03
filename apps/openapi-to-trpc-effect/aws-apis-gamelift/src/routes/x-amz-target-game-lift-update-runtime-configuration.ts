import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateRuntimeConfigurationInputSchema,
  UpdateRuntimeConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateRuntimeConfigurationRouter = t.router({
  postXAmzTargetGameLiftUpdateRuntimeConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRuntimeConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateRuntimeConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

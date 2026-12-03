import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFleetPortSettingsInputSchema,
  UpdateFleetPortSettingsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateFleetPortSettingsRouter = t.router({
  postXAmzTargetGameLiftUpdateFleetPortSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFleetPortSettingsInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateFleetPortSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFleetPortSettingsInputSchema,
  UpdateFleetPortSettingsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateFleetPortSettingsRouter = t.router({
  postXAmzTargetGameLiftUpdateFleetPortSettings: t.procedure
    .input(UpdateFleetPortSettingsInputSchema)
    .output(UpdateFleetPortSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

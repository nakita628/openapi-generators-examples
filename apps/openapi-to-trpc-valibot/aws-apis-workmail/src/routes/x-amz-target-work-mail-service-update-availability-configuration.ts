import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAvailabilityConfigurationRequestSchema,
  UpdateAvailabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateAvailabilityConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateAvailabilityConfiguration: t.procedure
    .input(UpdateAvailabilityConfigurationRequestSchema)
    .output(UpdateAvailabilityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

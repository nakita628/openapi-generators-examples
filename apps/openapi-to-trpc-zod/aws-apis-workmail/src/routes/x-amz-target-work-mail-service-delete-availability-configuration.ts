import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAvailabilityConfigurationRequestSchema,
  DeleteAvailabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteAvailabilityConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteAvailabilityConfiguration: t.procedure
    .input(DeleteAvailabilityConfigurationRequestSchema)
    .output(DeleteAvailabilityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAvailabilityConfigurationRequestSchema,
  CreateAvailabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateAvailabilityConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceCreateAvailabilityConfiguration: t.procedure
    .input(CreateAvailabilityConfigurationRequestSchema)
    .output(CreateAvailabilityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

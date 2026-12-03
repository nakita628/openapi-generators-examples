import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAvailabilityConfigurationRequestSchema,
  UpdateAvailabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateAvailabilityConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateAvailabilityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAvailabilityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAvailabilityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

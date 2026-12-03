import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAvailabilityConfigurationRequestSchema,
  CreateAvailabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateAvailabilityConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceCreateAvailabilityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAvailabilityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAvailabilityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

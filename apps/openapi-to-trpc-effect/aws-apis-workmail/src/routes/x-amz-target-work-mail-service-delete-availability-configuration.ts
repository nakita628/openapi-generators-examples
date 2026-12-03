import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAvailabilityConfigurationRequestSchema,
  DeleteAvailabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteAvailabilityConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteAvailabilityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAvailabilityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAvailabilityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

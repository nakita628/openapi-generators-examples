import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TestAvailabilityConfigurationRequestSchema,
  TestAvailabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceTestAvailabilityConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceTestAvailabilityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(TestAvailabilityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(TestAvailabilityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateObservabilityConfigurationRequestSchema,
  CreateObservabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateObservabilityConfigurationRouter = t.router({
  postXAmzTargetAppRunnerCreateObservabilityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateObservabilityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateObservabilityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

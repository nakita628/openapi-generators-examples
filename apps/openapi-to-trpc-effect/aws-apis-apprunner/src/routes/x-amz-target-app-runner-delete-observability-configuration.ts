import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteObservabilityConfigurationRequestSchema,
  DeleteObservabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteObservabilityConfigurationRouter = t.router({
  postXAmzTargetAppRunnerDeleteObservabilityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteObservabilityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteObservabilityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

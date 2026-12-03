import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAutoScalingConfigurationRequestSchema,
  CreateAutoScalingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateAutoScalingConfigurationRouter = t.router({
  postXAmzTargetAppRunnerCreateAutoScalingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAutoScalingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAutoScalingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

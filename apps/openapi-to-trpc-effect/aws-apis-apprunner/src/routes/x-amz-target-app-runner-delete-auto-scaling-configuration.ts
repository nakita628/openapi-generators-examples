import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAutoScalingConfigurationRequestSchema,
  DeleteAutoScalingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteAutoScalingConfigurationRouter = t.router({
  postXAmzTargetAppRunnerDeleteAutoScalingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAutoScalingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAutoScalingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

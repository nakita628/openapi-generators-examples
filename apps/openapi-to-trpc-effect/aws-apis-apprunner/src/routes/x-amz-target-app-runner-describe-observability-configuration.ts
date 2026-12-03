import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeObservabilityConfigurationRequestSchema,
  DescribeObservabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeObservabilityConfigurationRouter = t.router({
  postXAmzTargetAppRunnerDescribeObservabilityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeObservabilityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeObservabilityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRouterConfigurationRequestSchema,
  DescribeRouterConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeRouterConfigurationRouter = t.router({
  postXAmzTargetOvertureServiceDescribeRouterConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRouterConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRouterConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

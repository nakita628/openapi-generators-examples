import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAccessControlConfigurationRequestSchema,
  DescribeAccessControlConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccessControlConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccessControlConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

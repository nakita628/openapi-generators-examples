import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeApplicationStateRequestSchema,
  DescribeApplicationStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDescribeApplicationStateRouter = t.router({
  postXAmzTargetAWSMigrationHubDescribeApplicationState: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeApplicationStateRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeApplicationStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAppsRequestSchema, DescribeAppsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeAppsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeApps: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAppsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAppsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

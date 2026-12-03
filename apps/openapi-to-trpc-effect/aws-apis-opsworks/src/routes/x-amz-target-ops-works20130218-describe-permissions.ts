import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribePermissionsRequestSchema, DescribePermissionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribePermissionsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribePermissions: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePermissionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePermissionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

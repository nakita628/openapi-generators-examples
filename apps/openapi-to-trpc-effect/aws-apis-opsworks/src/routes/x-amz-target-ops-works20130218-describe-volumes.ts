import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeVolumesRequestSchema, DescribeVolumesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeVolumesRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeVolumes: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeVolumesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeVolumesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

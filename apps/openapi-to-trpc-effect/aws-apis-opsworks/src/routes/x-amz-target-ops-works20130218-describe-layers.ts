import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLayersRequestSchema, DescribeLayersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeLayersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeLayers: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLayersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLayersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

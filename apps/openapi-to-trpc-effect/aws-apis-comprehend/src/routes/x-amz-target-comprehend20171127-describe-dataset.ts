import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeDatasetRouter = t.router({
  postXAmzTargetComprehend20171127DescribeDataset: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDatasetRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDatasetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

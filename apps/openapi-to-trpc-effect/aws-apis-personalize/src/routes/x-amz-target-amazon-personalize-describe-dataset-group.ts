import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDatasetGroupRequestSchema,
  DescribeDatasetGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeDatasetGroupRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeDatasetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDatasetGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDatasetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

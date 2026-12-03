import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLineageGroupRequestSchema,
  DescribeLineageGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeLineageGroupRouter = t.router({
  postXAmzTargetSageMakerDescribeLineageGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLineageGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLineageGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

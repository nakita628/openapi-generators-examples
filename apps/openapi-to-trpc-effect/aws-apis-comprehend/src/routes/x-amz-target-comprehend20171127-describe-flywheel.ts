import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeFlywheelRequestSchema, DescribeFlywheelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeFlywheelRouter = t.router({
  postXAmzTargetComprehend20171127DescribeFlywheel: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFlywheelRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFlywheelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

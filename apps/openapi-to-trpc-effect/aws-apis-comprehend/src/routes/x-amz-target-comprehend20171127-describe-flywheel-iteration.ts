import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFlywheelIterationRequestSchema,
  DescribeFlywheelIterationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeFlywheelIterationRouter = t.router({
  postXAmzTargetComprehend20171127DescribeFlywheelIteration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFlywheelIterationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFlywheelIterationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

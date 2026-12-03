import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeStatementRequestSchema, DescribeStatementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataDescribeStatementRouter = t.router({
  postXAmzTargetRedshiftDataDescribeStatement: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStatementRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeStatementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

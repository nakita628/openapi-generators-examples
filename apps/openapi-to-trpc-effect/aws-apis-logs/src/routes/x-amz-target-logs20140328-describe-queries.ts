import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeQueriesRequestSchema, DescribeQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeQueriesRouter = t.router({
  postXAmzTargetLogs20140328DescribeQueries: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeQueriesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeQueriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

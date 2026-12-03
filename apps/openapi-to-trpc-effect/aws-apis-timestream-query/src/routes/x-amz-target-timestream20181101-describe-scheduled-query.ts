import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeScheduledQueryRequestSchema,
  DescribeScheduledQueryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeScheduledQueryRouter = t.router({
  postXAmzTargetTimestream20181101DescribeScheduledQuery: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeScheduledQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeScheduledQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

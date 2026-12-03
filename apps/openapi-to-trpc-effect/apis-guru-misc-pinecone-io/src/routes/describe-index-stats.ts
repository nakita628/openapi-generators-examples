import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeIndexStatsRequestSchema, DescribeIndexStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeIndexStatsRouter = t.router({
  postDescribeIndexStats: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeIndexStatsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeIndexStatsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeDataSharesForProducerRouter = t.router({
  getActionDescribeDataSharesForProducer: t.procedure
    .input(
      v.object({
        ProducerArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Status: v.optional(
          v.picklist(['ACTIVE', 'AUTHORIZED', 'PENDING_AUTHORIZATION', 'DEAUTHORIZED', 'REJECTED']),
        ),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('DescribeDataSharesForProducer'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDataSharesForProducer: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDataSharesForProducer'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

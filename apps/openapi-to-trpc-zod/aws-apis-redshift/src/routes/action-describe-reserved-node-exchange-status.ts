import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeReservedNodeExchangeStatusRouter = t.router({
  getActionDescribeReservedNodeExchangeStatus: t.procedure
    .input(
      z.object({
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        ReservedNodeExchangeRequestId: z.string().max(2147483647).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeReservedNodeExchangeStatus'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedNodeExchangeStatus: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedNodeExchangeStatus'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

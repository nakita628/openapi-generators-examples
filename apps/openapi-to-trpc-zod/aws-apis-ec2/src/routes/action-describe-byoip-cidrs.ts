import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeByoipCidrsRouter = t.router({
  getActionDescribeByoipCidrs: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        MaxResults: z.int().min(1).max(100),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeByoipCidrs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeByoipCidrs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeByoipCidrs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

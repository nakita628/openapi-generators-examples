import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeNetworkInterfaceAttributeRouter = t.router({
  getActionDescribeNetworkInterfaceAttribute: t.procedure
    .input(
      z.object({
        Attribute: z
          .enum(['description', 'groupSet', 'sourceDestCheck', 'attachment'])
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NetworkInterfaceId: z.string(),
        Action: z.literal('DescribeNetworkInterfaceAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInterfaceAttribute: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeNetworkInterfaceAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

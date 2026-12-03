import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeNetworkInterfaceAttributeRouter = t.router({
  getActionDescribeNetworkInterfaceAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.optional(
          v.picklist(['description', 'groupSet', 'sourceDestCheck', 'attachment']),
        ),
        DryRun: v.optional(v.boolean()),
        NetworkInterfaceId: v.string(),
        Action: v.literal('DescribeNetworkInterfaceAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInterfaceAttribute: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeNetworkInterfaceAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

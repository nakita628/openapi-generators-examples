import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, NetworkInterfacePermissionIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInterfacePermissionsRouter = t.router({
  getActionDescribeNetworkInterfacePermissions: t.procedure
    .input(
      v.object({
        NetworkInterfacePermissionId: v.optional(v.array(NetworkInterfacePermissionIdSchema)),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(255))),
        Action: v.literal('DescribeNetworkInterfacePermissions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInterfacePermissions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNetworkInterfacePermissions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

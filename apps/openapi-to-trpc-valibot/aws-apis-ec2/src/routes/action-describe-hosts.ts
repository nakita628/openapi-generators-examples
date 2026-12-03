import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DedicatedHostIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeHostsRouter = t.router({
  getActionDescribeHosts: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        HostId: v.optional(v.array(v.intersect([DedicatedHostIdSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeHosts'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeHosts: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeHosts'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

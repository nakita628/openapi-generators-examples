import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListenerArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeListenersRouter = t.router({
  getActionDescribeListeners: t.procedure
    .input(
      v.object({
        LoadBalancerArn: v.optional(v.string()),
        ListenerArns: v.optional(v.array(ListenerArnSchema)),
        Marker: v.optional(v.string()),
        PageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400))),
        Action: v.literal('DescribeListeners'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeListeners: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeListeners'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

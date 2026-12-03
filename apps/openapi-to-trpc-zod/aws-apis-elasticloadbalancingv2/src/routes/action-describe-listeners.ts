import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListenerArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeListenersRouter = t.router({
  getActionDescribeListeners: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string().exactOptional(),
        ListenerArns: z.array(ListenerArnSchema).exactOptional(),
        Marker: z.string().exactOptional(),
        PageSize: z.int().min(1).max(400).exactOptional(),
        Action: z.literal('DescribeListeners'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeListeners: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeListeners'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

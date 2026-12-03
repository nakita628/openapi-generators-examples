import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerRouter = t.router({
  getActionDeleteLoadBalancer: t.procedure
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Action: v.literal('DeleteLoadBalancer'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancer: t.procedure
    .input(v.object({ Action: v.literal('DeleteLoadBalancer'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

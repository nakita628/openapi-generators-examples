import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerRouter = t.router({
  getActionDeleteLoadBalancer: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string(),
        Action: z.literal('DeleteLoadBalancer'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancer: t.procedure
    .input(z.object({ Action: z.literal('DeleteLoadBalancer'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LoadBalancerAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyLoadBalancerAttributesRouter = t.router({
  getActionModifyLoadBalancerAttributes: t.procedure
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Attributes: v.pipe(v.array(LoadBalancerAttributeSchema), v.maxLength(20)),
        Action: v.literal('ModifyLoadBalancerAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLoadBalancerAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyLoadBalancerAttributes'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

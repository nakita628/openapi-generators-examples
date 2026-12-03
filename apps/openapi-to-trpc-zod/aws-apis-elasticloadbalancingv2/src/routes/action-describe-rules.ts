import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RuleArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeRulesRouter = t.router({
  getActionDescribeRules: t.procedure
    .input(
      z.object({
        ListenerArn: z.string().exactOptional(),
        RuleArns: z.array(RuleArnSchema).exactOptional(),
        Marker: z.string().exactOptional(),
        PageSize: z.int().min(1).max(400).exactOptional(),
        Action: z.literal('DescribeRules'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeRules: t.procedure
    .input(z.object({ Action: z.literal('DescribeRules'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

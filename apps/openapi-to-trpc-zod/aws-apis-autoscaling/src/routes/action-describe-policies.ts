import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceNameSchema, XmlStringMaxLen64Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribePoliciesRouter = t.router({
  getActionDescribePolicies: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
        PolicyNames: z.array(ResourceNameSchema).exactOptional(),
        PolicyTypes: z.array(XmlStringMaxLen64Schema).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribePolicies'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePolicies: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribePolicies'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

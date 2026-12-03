import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, VpcIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcClassicLinkRouter = t.router({
  getActionDescribeVpcClassicLink: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        VpcId: z.array(z.intersection(VpcIdSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeVpcClassicLink'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcClassicLink: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeVpcClassicLink'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

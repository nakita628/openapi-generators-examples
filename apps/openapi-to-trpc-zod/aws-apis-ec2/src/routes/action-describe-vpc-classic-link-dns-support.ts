import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VpcIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcClassicLinkDnsSupportRouter = t.router({
  getActionDescribeVpcClassicLinkDnsSupport: t.procedure
    .input(
      z.object({
        MaxResults: z.int().min(5).max(255).exactOptional(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        VpcIds: z.array(z.intersection(VpcIdSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeVpcClassicLinkDnsSupport'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcClassicLinkDnsSupport: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeVpcClassicLinkDnsSupport'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, VerifiedAccessInstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRouter = t.router({
  getActionDescribeVerifiedAccessInstanceLoggingConfigurations: t.procedure
    .input(
      z.object({
        VerifiedAccessInstanceId: z
          .array(z.intersection(VerifiedAccessInstanceIdSchema, z.any()))
          .exactOptional(),
        MaxResults: z.int().min(1).max(10).exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeVerifiedAccessInstanceLoggingConfigurations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessInstanceLoggingConfigurations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeVerifiedAccessInstanceLoggingConfigurations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, VerifiedAccessTrustProviderIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessTrustProvidersRouter = t.router({
  getActionDescribeVerifiedAccessTrustProviders: t.procedure
    .input(
      z.object({
        VerifiedAccessTrustProviderId: z
          .array(z.intersection(VerifiedAccessTrustProviderIdSchema, z.any()))
          .exactOptional(),
        MaxResults: z.int().min(5).max(200).exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeVerifiedAccessTrustProviders'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessTrustProviders: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeVerifiedAccessTrustProviders'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

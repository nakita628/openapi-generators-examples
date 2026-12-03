import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllocationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressesAttributeRouter = t.router({
  getActionDescribeAddressesAttribute: t.procedure
    .input(
      z.object({
        AllocationId: z.array(z.intersection(AllocationIdSchema, z.any())).exactOptional(),
        Attribute: z.literal('domain-name').exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeAddressesAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddressesAttribute: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAddressesAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

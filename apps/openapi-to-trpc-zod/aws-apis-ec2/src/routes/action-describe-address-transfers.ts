import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllocationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressTransfersRouter = t.router({
  getActionDescribeAddressTransfers: t.procedure
    .input(
      z.object({
        AllocationId: z.array(z.intersection(AllocationIdSchema, z.any())).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeAddressTransfers'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddressTransfers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAddressTransfers'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

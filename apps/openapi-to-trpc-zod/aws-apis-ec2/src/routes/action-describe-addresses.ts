import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllocationIdSchema, FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressesRouter = t.router({
  getActionDescribeAddresses: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        PublicIp: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        AllocationId: z.array(z.intersection(AllocationIdSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeAddresses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddresses: t.procedure
    .input(z.object({ Action: z.literal('DescribeAddresses'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

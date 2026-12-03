import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllocationIdSchema, FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressesRouter = t.router({
  getActionDescribeAddresses: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        PublicIp: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        AllocationId: v.optional(v.array(v.intersect([AllocationIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeAddresses'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddresses: t.procedure
    .input(v.object({ Action: v.literal('DescribeAddresses'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

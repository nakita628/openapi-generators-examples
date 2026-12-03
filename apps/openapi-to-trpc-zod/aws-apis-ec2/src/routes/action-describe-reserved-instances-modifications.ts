import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ReservedInstancesModificationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesModificationsRouter = t.router({
  getActionDescribeReservedInstancesModifications: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        ReservedInstancesModificationId: z
          .array(z.intersection(ReservedInstancesModificationIdSchema, z.any()))
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeReservedInstancesModifications'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstancesModifications: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeReservedInstancesModifications'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

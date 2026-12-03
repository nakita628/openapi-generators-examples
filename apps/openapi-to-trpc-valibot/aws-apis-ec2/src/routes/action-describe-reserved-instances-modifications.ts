import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ReservedInstancesModificationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesModificationsRouter = t.router({
  getActionDescribeReservedInstancesModifications: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        ReservedInstancesModificationId: v.optional(
          v.array(v.intersect([ReservedInstancesModificationIdSchema, v.any()])),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeReservedInstancesModifications'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstancesModifications: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeReservedInstancesModifications'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetDefaultCreditSpecificationRouter = t.router({
  getActionGetDefaultCreditSpecification: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceFamily: v.picklist(['t2', 't3', 't3a', 't4g']),
        Action: v.literal('GetDefaultCreditSpecification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetDefaultCreditSpecification: t.procedure
    .input(
      v.object({
        Action: v.literal('GetDefaultCreditSpecification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

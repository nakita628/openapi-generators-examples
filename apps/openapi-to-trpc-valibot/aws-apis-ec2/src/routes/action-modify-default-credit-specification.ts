import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyDefaultCreditSpecificationRouter = t.router({
  getActionModifyDefaultCreditSpecification: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceFamily: v.picklist(['t2', 't3', 't3a', 't4g']),
        CpuCredits: v.string(),
        Action: v.literal('ModifyDefaultCreditSpecification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDefaultCreditSpecification: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyDefaultCreditSpecification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

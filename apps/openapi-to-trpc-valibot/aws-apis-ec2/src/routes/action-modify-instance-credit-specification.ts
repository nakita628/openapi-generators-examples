import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceCreditSpecificationRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceCreditSpecificationRouter = t.router({
  getActionModifyInstanceCreditSpecification: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        InstanceCreditSpecification: v.array(
          v.intersect([InstanceCreditSpecificationRequestSchema, v.any()]),
        ),
        Action: v.literal('ModifyInstanceCreditSpecification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceCreditSpecification: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyInstanceCreditSpecification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

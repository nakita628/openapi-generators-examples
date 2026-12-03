import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVerifiedAccessInstanceRouter = t.router({
  getActionCreateVerifiedAccessInstance: t.procedure
    .input(
      v.object({
        Description: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateVerifiedAccessInstance'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessInstance: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateVerifiedAccessInstance'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

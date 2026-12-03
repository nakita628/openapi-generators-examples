import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorFilterRouter = t.router({
  getActionCreateTrafficMirrorFilter: t.procedure
    .input(
      v.object({
        Description: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateTrafficMirrorFilter'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorFilter: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTrafficMirrorFilter'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

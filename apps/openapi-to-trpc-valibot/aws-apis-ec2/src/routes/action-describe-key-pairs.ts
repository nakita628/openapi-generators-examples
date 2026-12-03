import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, KeyPairIdSchema, KeyPairNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeKeyPairsRouter = t.router({
  getActionDescribeKeyPairs: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        KeyName: v.optional(v.array(v.intersect([KeyPairNameSchema, v.any()]))),
        KeyPairId: v.optional(v.array(v.intersect([KeyPairIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        IncludePublicKey: v.optional(v.boolean()),
        Action: v.literal('DescribeKeyPairs'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeKeyPairs: t.procedure
    .input(v.object({ Action: v.literal('DescribeKeyPairs'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateTrunkInterfaceRouter = t.router({
  getActionAssociateTrunkInterface: t.procedure
    .input(
      v.object({
        BranchInterfaceId: v.string(),
        TrunkInterfaceId: v.string(),
        VlanId: v.optional(v.pipe(v.number(), v.integer())),
        GreKey: v.optional(v.pipe(v.number(), v.integer())),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AssociateTrunkInterface'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTrunkInterface: t.procedure
    .input(
      v.object({ Action: v.literal('AssociateTrunkInterface'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListIdentitiesRouter = t.router({
  getActionListIdentities: t.procedure
    .input(
      v.object({
        IdentityType: v.optional(v.picklist(['EmailAddress', 'Domain'])),
        NextToken: v.optional(v.string()),
        MaxItems: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('ListIdentities'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListIdentities: t.procedure
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListIdentities'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

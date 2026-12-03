import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetManagedPrefixListAssociationsRouter = t.router({
  getActionGetManagedPrefixListAssociations: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PrefixListId: v.string(),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(255))),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetManagedPrefixListAssociations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetManagedPrefixListAssociations: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetManagedPrefixListAssociations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

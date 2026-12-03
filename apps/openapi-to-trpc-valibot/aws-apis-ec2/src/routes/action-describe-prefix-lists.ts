import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, PrefixListResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePrefixListsRouter = t.router({
  getActionDescribePrefixLists: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        PrefixListId: v.optional(v.array(v.intersect([PrefixListResourceIdSchema, v.any()]))),
        Action: v.literal('DescribePrefixLists'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePrefixLists: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribePrefixLists'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

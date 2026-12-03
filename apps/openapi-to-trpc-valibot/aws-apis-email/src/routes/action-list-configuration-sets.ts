import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListConfigurationSetsRouter = t.router({
  getActionListConfigurationSets: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxItems: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('ListConfigurationSets'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListConfigurationSets: t.procedure
    .input(
      v.object({ Action: v.literal('ListConfigurationSets'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

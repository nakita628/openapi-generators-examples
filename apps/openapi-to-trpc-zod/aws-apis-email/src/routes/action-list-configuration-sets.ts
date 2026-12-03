import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListConfigurationSetsRouter = t.router({
  getActionListConfigurationSets: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxItems: z.int().exactOptional(),
        Action: z.literal('ListConfigurationSets'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListConfigurationSets: t.procedure
    .input(
      z.object({ Action: z.literal('ListConfigurationSets'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

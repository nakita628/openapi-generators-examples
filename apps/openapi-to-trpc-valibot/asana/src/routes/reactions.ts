import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NextPageSchema, ReactionCompactSchema } from '../components'

const t = initTRPC.create()

export const reactionsRouter = t.router({
  getReactions: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        target: v.string(),
        emoji_base: v.string(),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(ReactionCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

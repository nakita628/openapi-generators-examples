import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NextPageSchema, ReactionCompactSchema } from '../components'

const t = initTRPC.create()

export const reactionsRouter = t.router({
  getReactions: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        target: z.string(),
        emoji_base: z.string(),
      }),
    )
    .output(
      z.object({
        data: z.array(ReactionCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

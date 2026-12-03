import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const latestpostsRouter = t.router({
  getLatestpostsTopicSlug: t.procedure
    .input(z.object({ topic_slug: z.string().meta({ examples: ['artificial-intelligence'] }) }))
    .output(
      z.object({
        latestposts: z.array(z.string().meta({ examples: ['67fa62fc1971'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const latestpostsRouter = t.router({
  getLatestpostsTopicSlug: t.procedure
    .input(
      v.object({
        topic_slug: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          latestposts: v.array(v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

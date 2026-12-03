import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const topWriterRouter = t.router({
  getTopWriterTopicSlug: t.procedure
    .input(
      v.object({
        topic_slug: v.pipe(v.string(), v.metadata({ examples: ['relationships'] })),
        count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          top_writers: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

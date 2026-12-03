import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const topWriterRouter = t.router({
  getTopWriterTopicSlug: t.procedure
    .input(
      z.object({
        topic_slug: z.string().meta({ examples: ['relationships'] }),
        count: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        top_writers: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

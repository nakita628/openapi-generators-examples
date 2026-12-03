import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BestPodcastsResponseSchema } from '../components'

const t = initTRPC.create()

export const bestPodcastsRouter = t.router({
  getBestPodcasts: t.procedure
    .input(
      z.object({
        genre_id: z
          .string()
          .meta({ examples: [93] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
        region: z
          .string()
          .default('us')
          .meta({ examples: ['us'] })
          .exactOptional(),
        publisher_region: z.string().exactOptional(),
        language: z.string().exactOptional(),
        sort: z
          .enum([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
            'listen_score',
          ])
          .default('recent_added_first')
          .exactOptional(),
        safe_mode: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(BestPodcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeletePodcastResponseSchema,
  GetPodcastRecommendationsResponseSchema,
  GetPodcastsInBatchResponseSchema,
  PodcastAudienceResponseSchema,
  PodcastFullSchema,
  SubmitPodcastResponseSchema,
} from '../components'

const t = initTRPC.create()

export const podcastsRouter = t.router({
  postPodcasts: t.procedure.output(GetPodcastsInBatchResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPodcastsSubmit: t.procedure.output(SubmitPodcastResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPodcastsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        next_episode_pub_date: z.int().exactOptional(),
        sort: z.enum(['recent_first', 'oldest_first']).default('recent_first').exactOptional(),
      }),
    )
    .output(PodcastFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePodcastsId: t.procedure
    .input(z.object({ id: z.string(), reason: z.string().exactOptional() }))
    .output(DeletePodcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPodcastsIdAudience: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PodcastAudienceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPodcastsIdRecommendations: t.procedure
    .input(
      z.object({
        id: z.string(),
        safe_mode: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(GetPodcastRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

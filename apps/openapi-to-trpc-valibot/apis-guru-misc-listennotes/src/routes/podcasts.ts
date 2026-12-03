import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.string(),
        next_episode_pub_date: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.picklist(['recent_first', 'oldest_first']), 'recent_first'),
      }),
    )
    .output(PodcastFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePodcastsId: t.procedure
    .input(v.object({ id: v.string(), reason: v.optional(v.string()) }))
    .output(DeletePodcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPodcastsIdAudience: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PodcastAudienceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPodcastsIdRecommendations: t.procedure
    .input(
      v.object({
        id: v.string(),
        safe_mode: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(GetPodcastRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

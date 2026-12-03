import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EpisodeFullSchema,
  GetEpisodeRecommendationsResponseSchema,
  GetEpisodesInBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const episodesRouter = t.router({
  postEpisodes: t.procedure.output(GetEpisodesInBatchResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEpisodesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['6b6d65930c5a4f71b254465871fed370'] })),
        show_transcript: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(EpisodeFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdRecommendations: t.procedure
    .input(
      v.object({
        id: v.string(),
        safe_mode: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(GetEpisodeRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.string().meta({ examples: ['6b6d65930c5a4f71b254465871fed370'] }),
        show_transcript: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(EpisodeFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdRecommendations: t.procedure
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
    .output(GetEpisodeRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

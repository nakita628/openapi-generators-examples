import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EpisodeFullSchema,
  GetEpisodeRecommendationsResponseSchema,
  GetEpisodesInBatchResponseSchema,
} from '../components'

export const postEpisodes = os
  .route({
    method: 'POST',
    path: '/episodes',
    tags: ['Directory API'],
    summary: 'Batch fetch basic meta data for episodes',
    description:
      'Batch fetch basic meta data for up to 10 episodes. This endpoint could be used to implement custom playlists for individual episodes. For detailed meta data of an individual episode, you need to use `GET /episodes/{id}`. This endpoint is available only in the PRO/ENTERPRISE plan.\n',
  })
  .output(GetEpisodesInBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesId = os
  .route({
    method: 'GET',
    path: '/episodes/{id}',
    tags: ['Directory API'],
    summary: 'Fetch detailed meta data for an episode by id',
    description: 'Fetch detailed meta data for a specific episode.',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['6b6d65930c5a4f71b254465871fed370'] }),
      show_transcript: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(EpisodeFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesIdRecommendations = os
  .route({
    method: 'GET',
    path: '/episodes/{id}/recommendations',
    tags: ['Directory API'],
    summary: 'Fetch recommendations for an episode',
    description: 'Fetch up to 8 episode recommendations based on the given episode id.',
  })
  .input(
    z.object({
      id: z.string(),
      safe_mode: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(GetEpisodeRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

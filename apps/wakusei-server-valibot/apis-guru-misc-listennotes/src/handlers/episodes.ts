import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['6b6d65930c5a4f71b254465871fed370'] })),
      show_transcript: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ examples: [1], default: 0 }),
        ),
      ),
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
    v.object({
      id: v.string(),
      safe_mode: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      ),
    }),
  )
  .output(GetEpisodeRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

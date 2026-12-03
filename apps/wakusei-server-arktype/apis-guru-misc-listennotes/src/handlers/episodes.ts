import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string'),
      'show_transcript?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string'),
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  )
  .output(GetEpisodeRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

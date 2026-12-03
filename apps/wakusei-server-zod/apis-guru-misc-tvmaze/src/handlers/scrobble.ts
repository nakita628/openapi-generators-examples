import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BulkResponseSchema,
  EpisodeSchema,
  MarkTypeSchema,
  MarkedEpisodeSchema,
} from '../components'

export const postScrobbleEpisodes = os
  .route({
    method: 'POST',
    path: '/scrobble/episodes',
    tags: ['scrobbling'],
    summary: 'Mark episodes as acquired or watched based on their IDs',
    description: 'This endpoint can be used by all users, even without premium',
    successDescription: 'All episodes were succesfully marked',
  })
  .input(
    z.array(
      z.object({
        episode_id: z.int().meta({ description: 'The TVmaze episode ID' }).exactOptional(),
        marked_at: z
          .int()
          .meta({
            description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          })
          .exactOptional(),
        type: MarkTypeSchema.exactOptional(),
      }),
    ),
  )
  .output(BulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScrobbleEpisodesEpisodeId = os
  .route({
    method: 'PUT',
    path: '/scrobble/episodes/{episode_id}',
    tags: ['scrobbling'],
    summary: 'Mark an episode as acquired or watched based on its ID',
    description: 'This endpoint can be used by all users, even without premium',
    successDescription: 'this episode is now marked',
  })
  .input(
    z.object({
      episode_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _embedded: z.object({ episode: EpisodeSchema.exactOptional() }).exactOptional(),
      marked_at: z
        .int()
        .meta({
          description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        })
        .exactOptional(),
      type: MarkTypeSchema.exactOptional(),
    }),
  )
  .output(MarkedEpisodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScrobbleShows = os
  .route({
    method: 'POST',
    path: '/scrobble/shows',
    tags: ['scrobbling'],
    summary: 'Mark episodes within a show as acquired or watched based on their attributes',
    description:
      'To specify a show, supply either `tvmaze_id`, `thetvdb_id` or `imdb_id`. To specify an episode, supply either both `season` and `episode`, or `airdate`.\n\nThis endpoint can be used by all users, even without premium.\n',
    successDescription: 'All episodes were succesfully marked',
  })
  .input(
    z.object({
      tvmaze_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      thetvdb_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      imdb_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(BulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrobbleShowsShowId = os
  .route({
    method: 'GET',
    path: '/scrobble/shows/{show_id}',
    tags: ['scrobbling'],
    summary: 'List watched and acquired episodes for a show',
    description: 'This endpoint can be used by all users, even without premium',
    successDescription: 'An array of marked episodes',
  })
  .input(
    z.object({
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      embed: z.literal('episode').exactOptional(),
    }),
  )
  .output(z.array(MarkedEpisodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

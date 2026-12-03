import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.array(
      v.partial(
        v.object({
          episode_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The TVmaze episode ID'),
          ),
          marked_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            ),
          ),
          type: MarkTypeSchema,
        }),
      ),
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
    v.object({
      episode_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _embedded: v.optional(v.partial(v.object({ episode: EpisodeSchema }))),
      marked_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Epoch timestamp for when the user watched the episode, or 0 for unknown.'),
        ),
      ),
      type: v.optional(MarkTypeSchema),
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
    v.object({
      tvmaze_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      thetvdb_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      imdb_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      embed: v.optional(v.literal('episode')),
    }),
  )
  .output(v.array(MarkedEpisodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

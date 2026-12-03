import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(
      type({
        'episode_id?': type('number.integer').describe('The TVmaze episode ID'),
        'marked_at?': type('number.integer').describe(
          'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        ),
        'type?': MarkTypeSchema,
      }),
    ).array(),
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
    type({
      episode_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_embedded?': type({ 'episode?': EpisodeSchema }),
      'marked_at?': type('number.integer').describe(
        'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
      ),
      'type?': MarkTypeSchema,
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
    type({
      'tvmaze_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'thetvdb_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'imdb_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'embed?': type("'episode'"),
    }),
  )
  .output(type(MarkedEpisodeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

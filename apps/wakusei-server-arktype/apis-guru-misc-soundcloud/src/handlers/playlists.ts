import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateUpdatePlaylistRequestSchema } from '../components'

export const getPlaylists = os
  .route({
    method: 'GET',
    path: '/playlists',
    tags: ['search'],
    summary: 'Performs a playlist search based on a query',
    successDescription: 'Success',
  })
  .input(
    type({
      q: type('string'),
      'access?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'playable' | 'preview' | 'blocked'").array(),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaylists = os
  .route({
    method: 'POST',
    path: '/playlists',
    tags: ['playlists'],
    summary: 'Creates a playlist.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(CreateUpdatePlaylistRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistId = os
  .route({
    method: 'GET',
    path: '/playlists/{playlist_id}',
    tags: ['playlists'],
    summary: 'Returns a playlist.',
    successDescription: 'Success',
  })
  .input(
    type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'secret_token?': type('string'),
      'access?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'playable' | 'preview' | 'blocked'").array(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPlaylistsPlaylistId = os
  .route({
    method: 'PUT',
    path: '/playlists/{playlist_id}',
    tags: ['playlists'],
    summary: 'Updates a playlist.',
    successDescription: 'Success',
  })
  .input(
    type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'playlist?': type({
        'description?': type('string').describe('Description of the playlist'),
        'sharing?': type("'public' | 'private'").describe('public or private'),
        'title?': type('string').describe('Title of the playlist'),
        'tracks?': type(type({ id: type('string').describe('SoundCloud track id') }))
          .array()
          .describe('List of tracks to add to playlist'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlaylistsPlaylistId = os
  .route({
    method: 'DELETE',
    path: '/playlists/{playlist_id}',
    tags: ['playlists'],
    summary: 'Deletes a playlist.',
    successDescription: 'Success',
  })
  .input(
    type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistIdReposters = os
  .route({
    method: 'GET',
    path: '/playlists/{playlist_id}/reposters',
    tags: ['playlists'],
    summary: "Returns a collection of playlist's reposters.",
    successDescription: 'Success',
  })
  .input(
    type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistIdTracks = os
  .route({
    method: 'GET',
    path: '/playlists/{playlist_id}/tracks',
    tags: ['playlists'],
    summary: 'Returns tracks under a playlist.',
    successDescription: 'Success',
  })
  .input(
    type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'secret_token?': type('string'),
      'access?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'playable' | 'preview' | 'blocked'").array(),
        ),
      ),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

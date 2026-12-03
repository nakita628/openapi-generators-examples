import { os } from '@orpc/server'
import { type } from 'arktype'

export const postLikesPlaylistsPlaylistId = os
  .route({
    method: 'POST',
    path: '/likes/playlists/{playlist_id}',
    tags: ['likes'],
    summary: 'Likes a playlist.',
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

export const deleteLikesPlaylistsPlaylistId = os
  .route({
    method: 'DELETE',
    path: '/likes/playlists/{playlist_id}',
    tags: ['likes'],
    summary: 'Unlikes a playlist.',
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

export const postLikesTracksTrackId = os
  .route({
    method: 'POST',
    path: '/likes/tracks/{track_id}',
    tags: ['likes'],
    summary: 'Likes a track.',
    successDescription: 'Success',
  })
  .input(
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLikesTracksTrackId = os
  .route({
    method: 'DELETE',
    path: '/likes/tracks/{track_id}',
    tags: ['likes'],
    summary: 'Unlikes a track.',
    successDescription: 'Success',
  })
  .input(
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

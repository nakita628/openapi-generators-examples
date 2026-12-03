import { os } from '@orpc/server'
import { type } from 'arktype'

export const postRepostsPlaylistsPlaylistId = os
  .route({
    method: 'POST',
    path: '/reposts/playlists/{playlist_id}',
    tags: ['reposts'],
    summary: 'Reposts a playlist as the authenticated user',
    successStatus: 201,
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

export const deleteRepostsPlaylistsPlaylistId = os
  .route({
    method: 'DELETE',
    path: '/reposts/playlists/{playlist_id}',
    tags: ['reposts'],
    summary: 'Removes a repost on a playlist as the authenticated user',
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

export const postRepostsTracksTrackId = os
  .route({
    method: 'POST',
    path: '/reposts/tracks/{track_id}',
    tags: ['reposts'],
    summary: 'Reposts a track as the authenticated user',
    successStatus: 201,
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

export const deleteRepostsTracksTrackId = os
  .route({
    method: 'DELETE',
    path: '/reposts/tracks/{track_id}',
    tags: ['reposts'],
    summary: 'Removes a repost on a track as the authenticated user',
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

import { os } from '@orpc/server'
import * as v from 'valibot'

export const postRepostsPlaylistsPlaylistId = os
  .route({
    method: 'POST',
    path: '/reposts/playlists/{playlist_id}',
    tags: ['reposts'],
    summary: 'Reposts a playlist as the authenticated user',
    successStatus: 201,
  })
  .input(
    v.object({
      playlist_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      playlist_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      track_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      track_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

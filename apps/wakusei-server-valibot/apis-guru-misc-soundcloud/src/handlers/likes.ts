import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLikesPlaylistsPlaylistId = os
  .route({
    method: 'POST',
    path: '/likes/playlists/{playlist_id}',
    tags: ['likes'],
    summary: 'Likes a playlist.',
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

export const deleteLikesPlaylistsPlaylistId = os
  .route({
    method: 'DELETE',
    path: '/likes/playlists/{playlist_id}',
    tags: ['likes'],
    summary: 'Unlikes a playlist.',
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

export const postLikesTracksTrackId = os
  .route({
    method: 'POST',
    path: '/likes/tracks/{track_id}',
    tags: ['likes'],
    summary: 'Likes a track.',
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

export const deleteLikesTracksTrackId = os
  .route({
    method: 'DELETE',
    path: '/likes/tracks/{track_id}',
    tags: ['likes'],
    summary: 'Unlikes a track.',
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

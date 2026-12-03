import { os } from '@orpc/server'
import * as z from 'zod'

export const postLikesPlaylistsPlaylistId = os
  .route({
    method: 'POST',
    path: '/likes/playlists/{playlist_id}',
    tags: ['likes'],
    summary: 'Likes a playlist.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      playlist_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      playlist_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      track_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      track_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const postRepostsPlaylistsPlaylistId = os
  .route({
    method: 'POST',
    path: '/reposts/playlists/{playlist_id}',
    tags: ['reposts'],
    summary: 'Reposts a playlist as the authenticated user',
    successStatus: 201,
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

export const deleteRepostsPlaylistsPlaylistId = os
  .route({
    method: 'DELETE',
    path: '/reposts/playlists/{playlist_id}',
    tags: ['reposts'],
    summary: 'Removes a repost on a playlist as the authenticated user',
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

export const postRepostsTracksTrackId = os
  .route({
    method: 'POST',
    path: '/reposts/tracks/{track_id}',
    tags: ['reposts'],
    summary: 'Reposts a track as the authenticated user',
    successStatus: 201,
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

export const deleteRepostsTracksTrackId = os
  .route({
    method: 'DELETE',
    path: '/reposts/tracks/{track_id}',
    tags: ['reposts'],
    summary: 'Removes a repost on a track as the authenticated user',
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

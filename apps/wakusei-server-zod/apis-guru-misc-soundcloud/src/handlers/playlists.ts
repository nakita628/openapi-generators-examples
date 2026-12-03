import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      q: z.string(),
      access: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['playable', 'preview', 'blocked'])),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(50)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      linked_partitioning: z.stringbool().exactOptional(),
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
    z.object({
      playlist_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      secret_token: z.string().exactOptional(),
      access: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['playable', 'preview', 'blocked'])),
          ),
        )
        .exactOptional(),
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
    z.object({
      playlist_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      playlist: z
        .object({
          description: z
            .string()
            .meta({ description: 'Description of the playlist' })
            .exactOptional(),
          sharing: z
            .enum(['public', 'private'])
            .meta({ description: 'public or private' })
            .exactOptional(),
          title: z.string().meta({ description: 'Title of the playlist' }).exactOptional(),
          tracks: z
            .array(z.object({ id: z.string().meta({ description: 'SoundCloud track id' }) }))
            .meta({ description: 'List of tracks to add to playlist' })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      playlist_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      playlist_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(50)
        .exactOptional(),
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
    z.object({
      playlist_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      secret_token: z.string().exactOptional(),
      access: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['playable', 'preview', 'blocked'])),
          ),
        )
        .exactOptional(),
      linked_partitioning: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

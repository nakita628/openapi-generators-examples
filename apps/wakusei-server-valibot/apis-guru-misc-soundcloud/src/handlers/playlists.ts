import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      q: v.string(),
      access: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['playable', 'preview', 'blocked'])),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      linked_partitioning: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      playlist_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      secret_token: v.optional(v.string()),
      access: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['playable', 'preview', 'blocked'])),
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
    v.object({
      playlist_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      playlist: v.optional(
        v.partial(
          v.object({
            description: v.pipe(v.string(), v.description('Description of the playlist')),
            sharing: v.pipe(v.picklist(['public', 'private']), v.description('public or private')),
            title: v.pipe(v.string(), v.description('Title of the playlist')),
            tracks: v.pipe(
              v.array(v.object({ id: v.pipe(v.string(), v.description('SoundCloud track id')) })),
              v.description('List of tracks to add to playlist'),
            ),
          }),
        ),
      ),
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

export const getPlaylistsPlaylistIdReposters = os
  .route({
    method: 'GET',
    path: '/playlists/{playlist_id}/reposters',
    tags: ['playlists'],
    summary: "Returns a collection of playlist's reposters.",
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
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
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
    v.object({
      playlist_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      secret_token: v.optional(v.string()),
      access: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['playable', 'preview', 'blocked'])),
        ),
      ),
      linked_partitioning: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

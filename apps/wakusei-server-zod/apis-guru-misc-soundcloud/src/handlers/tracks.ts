import { os } from '@orpc/server'
import * as z from 'zod'

export const getTracks = os
  .route({
    method: 'GET',
    path: '/tracks',
    tags: ['search'],
    summary: 'Performs a track search based on a query',
    successDescription: 'Success',
  })
  .input(
    z.object({
      q: z.string(),
      ids: z.string().exactOptional(),
      genres: z.string().exactOptional(),
      tags: z.string().exactOptional(),
      bpm: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.object({
            from: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Return tracks with at least this bpm value', examples: [123] })
              .exactOptional(),
            to: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Return tracks with at most this bpm value', examples: [456] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      duration: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.object({
            from: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Return tracks with at least this duration value',
                examples: [123456],
              })
              .exactOptional(),
            to: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Return tracks with at most this duration value',
                examples: [456789],
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      created_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.object({
            from: z
              .string()
              .meta({
                description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
                examples: ['2020-12-24T00:00:00.000Z'],
              })
              .exactOptional(),
            to: z
              .string()
              .meta({
                description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
                examples: ['2020-12-26T00:00:00.000Z'],
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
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

export const postTracks = os
  .route({
    method: 'POST',
    path: '/tracks',
    tags: ['tracks'],
    summary: 'Uploads a new track.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTracksTrackId = os
  .route({
    method: 'GET',
    path: '/tracks/{track_id}',
    tags: ['tracks'],
    summary: 'Returns a track.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      track_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      secret_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTracksTrackId = os
  .route({
    method: 'PUT',
    path: '/tracks/{track_id}',
    tags: ['tracks'],
    summary: "Updates a track's information.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      track_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      track: z
        .object({
          commentable: z.boolean().default(true).exactOptional(),
          description: z.string().exactOptional(),
          downloadable: z.boolean().default(true).exactOptional(),
          embeddable_by: z
            .enum(['all', 'me', 'none'])
            .meta({ description: 'who can embed this track "all", "me", or "none"' })
            .exactOptional(),
          genre: z.string().exactOptional(),
          isrc: z.string().exactOptional(),
          label_name: z.string().exactOptional(),
          license: z
            .enum([
              'no-rights-reserved',
              'all-rights-reserved',
              'cc-by',
              'cc-by-nc',
              'cc-by-nd',
              'cc-by-sa',
              'cc-by-nc-nd',
              'cc-by-nc-sa',
            ])
            .meta({
              description:
                'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
            })
            .exactOptional(),
          permalink: z.string().exactOptional(),
          purchase_url: z.string().exactOptional(),
          release: z.string().exactOptional(),
          release_date: z
            .string()
            .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
            .exactOptional(),
          sharing: z.enum(['public', 'private']).default('public').exactOptional(),
          streamable: z.boolean().default(true).exactOptional(),
          tag_list: z
            .string()
            .meta({
              description:
                'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
            })
            .exactOptional(),
          title: z.string().exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTracksTrackId = os
  .route({
    method: 'DELETE',
    path: '/tracks/{track_id}',
    tags: ['tracks'],
    summary: 'Deletes a track.',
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

export const getTracksTrackIdComments = os
  .route({
    method: 'GET',
    path: '/tracks/{track_id}/comments',
    tags: ['tracks'],
    summary: 'Returns the comments posted on the track(track_id).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      track_id: z.preprocess(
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

export const postTracksTrackIdComments = os
  .route({
    method: 'POST',
    path: '/tracks/{track_id}/comments',
    tags: ['tracks'],
    summary: 'Returns the newly created comment on success',
    successStatus: 201,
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

export const getTracksTrackIdFavoriters = os
  .route({
    method: 'GET',
    path: '/tracks/{track_id}/favoriters',
    tags: ['tracks'],
    summary: 'Returns a list of users who have favorited or liked the track.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      track_id: z.preprocess(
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
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTracksTrackIdRelated = os
  .route({
    method: 'GET',
    path: '/tracks/{track_id}/related',
    tags: ['tracks'],
    summary: 'Returns all related tracks of track on SoundCloud.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      track_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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

export const getTracksTrackIdReposters = os
  .route({
    method: 'GET',
    path: '/tracks/{track_id}/reposters',
    tags: ['tracks'],
    summary: "Returns a collection of track's reposters.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      track_id: z.preprocess(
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

export const getTracksTrackIdStreams = os
  .route({
    method: 'GET',
    path: '/tracks/{track_id}/streams',
    tags: ['tracks'],
    summary: "Returns a track's streamable URLs",
    successDescription: 'Success',
  })
  .input(
    z.object({
      track_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      secret_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

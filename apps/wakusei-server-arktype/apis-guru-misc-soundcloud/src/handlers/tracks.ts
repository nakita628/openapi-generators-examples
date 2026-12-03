import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTracks = os
  .route({
    method: 'GET',
    path: '/tracks',
    tags: ['search'],
    summary: 'Performs a track search based on a query',
    successDescription: 'Success',
  })
  .input(
    type({
      q: type('string'),
      'ids?': type('string'),
      'genres?': type('string'),
      'tags?': type('string'),
      'bpm?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'from?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Return tracks with at least this bpm value'),
          'to?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Return tracks with at most this bpm value'),
        }),
      ),
      'duration?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'from?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Return tracks with at least this duration value'),
          'to?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Return tracks with at most this duration value'),
        }),
      ),
      'created_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'from?': type('string').describe(
            '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
          ),
          'to?': type('string').describe(
            '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
          ),
        }),
      ),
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
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'secret_token?': type('string'),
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
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'track?': type({
        'commentable?': 'boolean',
        'description?': 'string',
        'downloadable?': 'boolean',
        'embeddable_by?': type("'all' | 'me' | 'none'").describe(
          'who can embed this track "all", "me", or "none"',
        ),
        'genre?': 'string',
        'isrc?': 'string',
        'label_name?': 'string',
        'license?': type(
          "'no-rights-reserved' | 'all-rights-reserved' | 'cc-by' | 'cc-by-nc' | 'cc-by-nd' | 'cc-by-sa' | 'cc-by-nc-nd' | 'cc-by-nc-sa'",
        ).describe(
          'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
        ),
        'permalink?': 'string',
        'purchase_url?': 'string',
        'release?': 'string',
        'release_date?': type('string').describe(
          'string, formatted as yyyy-mm-dd, representing release date',
        ),
        'sharing?': "'public' | 'private'",
        'streamable?': 'boolean',
        'tag_list?': type('string').describe(
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
        ),
        'title?': 'string',
      }),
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
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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

export const getTracksTrackIdReposters = os
  .route({
    method: 'GET',
    path: '/tracks/{track_id}/reposters',
    tags: ['tracks'],
    summary: "Returns a collection of track's reposters.",
    successDescription: 'Success',
  })
  .input(
    type({
      track_id: type('string').pipe((data, ctx) => {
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

export const getTracksTrackIdStreams = os
  .route({
    method: 'GET',
    path: '/tracks/{track_id}/streams',
    tags: ['tracks'],
    summary: "Returns a track's streamable URLs",
    successDescription: 'Success',
  })
  .input(
    type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'secret_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['me'],
    summary: 'Returns the authenticated user’s information.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeActivities = os
  .route({
    method: 'GET',
    path: '/me/activities',
    tags: ['me'],
    summary: "Returns the authenticated user's activities.",
    successDescription: 'Success',
  })
  .input(
    type({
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeActivitiesAllOwn = os
  .route({
    method: 'GET',
    path: '/me/activities/all/own',
    tags: ['me'],
    summary: "Recent the authenticated user's activities.",
    successDescription: 'Success',
  })
  .input(
    type({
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeActivitiesTracks = os
  .route({
    method: 'GET',
    path: '/me/activities/tracks',
    tags: ['me'],
    summary: "Returns the authenticated user's recent track related activities.",
    successDescription: 'Success',
  })
  .input(
    type({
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeConnections = os
  .route({
    method: 'GET',
    path: '/me/connections',
    tags: ['me'],
    summary: "Returns a list of the authenticated user's connected social accounts.",
    successDescription: 'Success',
  })
  .input(
    type({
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

export const getMeConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/me/connections/{connection_id}',
    tags: ['me'],
    summary: "Returns the authenticated user's connected social account.",
    successDescription: 'Success',
  })
  .input(
    type({
      connection_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFavoritesIds = os
  .route({
    method: 'GET',
    path: '/me/favorites/ids',
    tags: ['me'],
    summary:
      "Returns user’s favorites ids. (use /me/likes/tracks instead to fetch the authenticated user's likes)",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFollowers = os
  .route({
    method: 'GET',
    path: '/me/followers',
    tags: ['me'],
    summary: 'Returns a list of users who are following the authenticated user.',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFollowersFollowerId = os
  .route({
    method: 'GET',
    path: '/me/followers/{follower_id}',
    tags: ['me'],
    summary:
      'Returns a user who is following the authenticated user. (use /users/{user_id} instead, to fetch the user details)',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      follower_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFollowings = os
  .route({
    method: 'GET',
    path: '/me/followings',
    tags: ['me'],
    summary: 'Returns a list of users who are followed by the authenticated user.',
    successDescription: 'Success',
  })
  .input(
    type({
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

export const getMeFollowingsTracks = os
  .route({
    method: 'GET',
    path: '/me/followings/tracks',
    tags: ['me'],
    summary: 'Returns a list of recent tracks from users followed by the authenticated user.',
    successDescription: 'Success',
  })
  .input(
    type({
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFollowingsUserId = os
  .route({
    method: 'GET',
    path: '/me/followings/{user_id}',
    tags: ['me'],
    summary:
      'Returns a user who is followed by the authenticated user. (use /users/{user_id} instead, to fetch the user details)',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeFollowingsUserId = os
  .route({
    method: 'PUT',
    path: '/me/followings/{user_id}',
    tags: ['me'],
    summary: 'Follows a user.',
    successDescription: 'Success',
  })
  .input(
    type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeFollowingsUserId = os
  .route({
    method: 'DELETE',
    path: '/me/followings/{user_id}',
    tags: ['me'],
    summary: 'Deletes a user who is followed by the authenticated user.',
    successDescription: 'Success',
  })
  .input(
    type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeLikesTracks = os
  .route({
    method: 'GET',
    path: '/me/likes/tracks',
    tags: ['me'],
    summary: 'Returns a list of favorited or liked tracks of the authenticated user.',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePlaylists = os
  .route({
    method: 'GET',
    path: '/me/playlists',
    tags: ['me'],
    summary: 'Returns user’s playlists (sets).',
    description: 'Returns playlist info, playlist tracks and tracks owner info.',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePlaylistsPlaylistId = os
  .route({
    method: 'GET',
    path: '/me/playlists/{playlist_id}',
    tags: ['me'],
    summary:
      'Returns playlist. (use /playlists/{playlist_id} instead, to fetch the playlist details)',
    deprecated: true,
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

export const getMeTracks = os
  .route({
    method: 'GET',
    path: '/me/tracks',
    tags: ['me'],
    summary: "Returns a list of user's tracks.",
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeTracksTrackId = os
  .route({
    method: 'GET',
    path: '/me/tracks/{track_id}',
    tags: ['me'],
    summary:
      'Returns a specified track. (use /tracks/{track_id} instead, to fetch the track details)',
    deprecated: true,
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

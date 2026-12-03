import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { CreateUpdatePlaylistRequestSchema } from './components'

export const contract = {
  getConnect: oc
    .route({
      method: 'GET',
      path: '/connect',
      tags: ['oauth'],
      summary:
        'The OAuth2 authorization endpoint. Your app redirects a user to this endpoint, allowing them to delegate access to their account.',
      description:
        '<h3>Security Advice</h3>\n* Using the [implicit OAuth authorization flow](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-16#section-2.1.2) (`response_type=token`)  is **not recommended**. It can suffer from access token leakage and access token replay attacks. Use `response_type=code` instead.\n* Use the `state` parameter for [CSRF protection](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-16#section-4.7). Pass a sufficient  random nonce here and verify this nonce again after retrieving the token.\n',
    })
    .input(
      type({
        client_id: type('string'),
        redirect_uri: type('string'),
        response_type: type("'code' | 'token' | 'code_and_token'"),
        scope: type('string'),
        'state?': type('string'),
      }),
    ),
  postLikesPlaylistsPlaylistId: oc
    .route({
      method: 'POST',
      path: '/likes/playlists/{playlist_id}',
      tags: ['likes'],
      summary: 'Likes a playlist.',
      successDescription: 'Success',
    })
    .input(
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  deleteLikesPlaylistsPlaylistId: oc
    .route({
      method: 'DELETE',
      path: '/likes/playlists/{playlist_id}',
      tags: ['likes'],
      summary: 'Unlikes a playlist.',
      successDescription: 'Success',
    })
    .input(
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postLikesTracksTrackId: oc
    .route({
      method: 'POST',
      path: '/likes/tracks/{track_id}',
      tags: ['likes'],
      summary: 'Likes a track.',
      successDescription: 'Success',
    })
    .input(
      type({
        track_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  deleteLikesTracksTrackId: oc
    .route({
      method: 'DELETE',
      path: '/likes/tracks/{track_id}',
      tags: ['likes'],
      summary: 'Unlikes a track.',
      successDescription: 'Success',
    })
    .input(
      type({
        track_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getMe: oc.route({
    method: 'GET',
    path: '/me',
    tags: ['me'],
    summary: 'Returns the authenticated user’s information.',
    successDescription: 'Success',
  }),
  getMeActivities: oc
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
    ),
  getMeActivitiesAllOwn: oc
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
    ),
  getMeActivitiesTracks: oc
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
    ),
  getMeConnections: oc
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
    ),
  getMeConnectionsConnectionId: oc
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
    ),
  getMeFavoritesIds: oc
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
    ),
  getMeFollowers: oc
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
    ),
  getMeFollowersFollowerId: oc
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
    ),
  getMeFollowings: oc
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
    ),
  getMeFollowingsTracks: oc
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
    ),
  getMeFollowingsUserId: oc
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
    ),
  putMeFollowingsUserId: oc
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
    ),
  deleteMeFollowingsUserId: oc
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
    ),
  getMeLikesTracks: oc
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getMePlaylists: oc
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
    ),
  getMePlaylistsPlaylistId: oc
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
    ),
  getMeTracks: oc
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getMeTracksTrackId: oc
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
    ),
  postOauth2Token: oc.route({
    method: 'POST',
    path: '/oauth2/token',
    tags: ['oauth'],
    summary:
      'This endpoint accepts POST requests and is used to provision access tokens once a user has authorized your application.',
    successDescription: 'Success',
  }),
  getPlaylists: oc
    .route({
      method: 'GET',
      path: '/playlists',
      tags: ['search'],
      summary: 'Performs a playlist search based on a query',
      successDescription: 'Success',
    })
    .input(
      type({
        q: type('string'),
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  postPlaylists: oc
    .route({
      method: 'POST',
      path: '/playlists',
      tags: ['playlists'],
      summary: 'Creates a playlist.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(CreateUpdatePlaylistRequestSchema),
  getPlaylistsPlaylistId: oc
    .route({
      method: 'GET',
      path: '/playlists/{playlist_id}',
      tags: ['playlists'],
      summary: 'Returns a playlist.',
      successDescription: 'Success',
    })
    .input(
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'secret_token?': type('string'),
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
      }),
    ),
  putPlaylistsPlaylistId: oc
    .route({
      method: 'PUT',
      path: '/playlists/{playlist_id}',
      tags: ['playlists'],
      summary: 'Updates a playlist.',
      successDescription: 'Success',
    })
    .input(
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'playlist?': type({
          'description?': type('string').describe('Description of the playlist'),
          'sharing?': type("'public' | 'private'").describe('public or private'),
          'title?': type('string').describe('Title of the playlist'),
          'tracks?': type(type({ id: type('string').describe('SoundCloud track id') }))
            .array()
            .describe('List of tracks to add to playlist'),
        }),
      }),
    ),
  deletePlaylistsPlaylistId: oc
    .route({
      method: 'DELETE',
      path: '/playlists/{playlist_id}',
      tags: ['playlists'],
      summary: 'Deletes a playlist.',
      successDescription: 'Success',
    })
    .input(
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getPlaylistsPlaylistIdReposters: oc
    .route({
      method: 'GET',
      path: '/playlists/{playlist_id}/reposters',
      tags: ['playlists'],
      summary: "Returns a collection of playlist's reposters.",
      successDescription: 'Success',
    })
    .input(
      type({
        playlist_id: type('string').pipe((data, ctx) => {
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
    ),
  getPlaylistsPlaylistIdTracks: oc
    .route({
      method: 'GET',
      path: '/playlists/{playlist_id}/tracks',
      tags: ['playlists'],
      summary: 'Returns tracks under a playlist.',
      successDescription: 'Success',
    })
    .input(
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'secret_token?': type('string'),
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  postRepostsPlaylistsPlaylistId: oc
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
    ),
  deleteRepostsPlaylistsPlaylistId: oc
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
    ),
  postRepostsTracksTrackId: oc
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
    ),
  deleteRepostsTracksTrackId: oc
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
    ),
  getResolve: oc
    .route({
      method: 'GET',
      path: '/resolve',
      tags: ['miscellaneous'],
      summary: 'Resolves soundcloud.com URLs to Resource URLs to use with the API.',
    })
    .input(type({ url: type('string') })),
  getTracks: oc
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
            const out = Object.entries(data).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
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
            const out = Object.entries(data).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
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
            const out = Object.entries(data).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  postTracks: oc.route({
    method: 'POST',
    path: '/tracks',
    tags: ['tracks'],
    summary: 'Uploads a new track.',
    successStatus: 201,
    successDescription: 'Success',
  }),
  getTracksTrackId: oc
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
    ),
  putTracksTrackId: oc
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
    ),
  deleteTracksTrackId: oc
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
    ),
  getTracksTrackIdComments: oc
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  postTracksTrackIdComments: oc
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
    ),
  getTracksTrackIdFavoriters: oc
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
    ),
  getTracksTrackIdRelated: oc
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getTracksTrackIdReposters: oc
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
    ),
  getTracksTrackIdStreams: oc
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
    ),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['search'],
      summary: 'Performs a user search based on a query',
      successDescription: 'Success',
    })
    .input(
      type({
        q: type('string'),
        'ids?': type('string'),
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['users'],
      summary: 'Returns a user.',
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getUsersUserIdComments: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/comments',
      tags: ['users'],
      summary: "Returns a list of user's comments.",
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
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
    ),
  getUsersUserIdFavorites: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/favorites',
      tags: ['users'],
      summary:
        "Returns a list of user's favorited or liked tracks. (use /users/:userId/likes/tracks instead, to fetch a user's likes)",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getUsersUserIdFollowers: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/followers',
      tags: ['users'],
      summary: 'Returns a list of user’s followers.',
      description: 'Returns a list of users that follows (user_id).',
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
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
    ),
  getUsersUserIdFollowings: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/followings',
      tags: ['users'],
      summary: 'Returns a list of user’s followings.',
      description: 'Returns list of users that (user_id) follows.',
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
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
    ),
  getUsersUserIdFollowingsFollowingId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/followings/{following_id}',
      tags: ['users'],
      summary:
        "Returns a user's following. (use /users/{user_id} instead, to fetch the user details)",
      description: 'Returns (following_id) that is followed by (user_id).',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        following_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getUsersUserIdLikesTracks: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/likes/tracks',
      tags: ['users'],
      summary: "Returns a list of user's liked tracks.",
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getUsersUserIdPlaylists: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/playlists',
      tags: ['users'],
      summary: "Returns a list of user's playlists.",
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getUsersUserIdTracks: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/tracks',
      tags: ['users'],
      summary: "Returns a list of user's tracks.",
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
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
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getUsersUserIdWebProfiles: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/web-profiles',
      tags: ['users'],
      summary:
        "Returns list of user's links added to their profile (website, facebook, instagram).",
      successDescription: 'Success',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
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
    ),
}

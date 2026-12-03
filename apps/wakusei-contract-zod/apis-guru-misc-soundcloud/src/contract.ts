import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        response_type: z.enum(['code', 'token', 'code_and_token']),
        scope: z.string(),
        state: z.string().exactOptional(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        connection_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        follower_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getResolve: oc
    .route({
      method: 'GET',
      path: '/resolve',
      tags: ['miscellaneous'],
      summary: 'Resolves soundcloud.com URLs to Resource URLs to use with the API.',
    })
    .input(z.object({ url: z.string() })),
  getTracks: oc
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
                .meta({
                  description: 'Return tracks with at least this bpm value',
                  examples: [123],
                })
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
                  description:
                    '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        secret_token: z.string().exactOptional(),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        secret_token: z.string().exactOptional(),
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
      z.object({
        q: z.string(),
        ids: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        following_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        user_id: z.preprocess(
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        user_id: z.preprocess(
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        user_id: z.preprocess(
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
}

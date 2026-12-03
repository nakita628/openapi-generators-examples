import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        client_id: v.string(),
        redirect_uri: v.string(),
        response_type: v.picklist(['code', 'token', 'code_and_token']),
        scope: v.string(),
        state: v.optional(v.string()),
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
      v.object({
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
      v.object({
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
      v.object({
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
      v.object({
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
      v.object({
        connection_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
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
      v.object({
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
      v.object({
        follower_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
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
      v.object({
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
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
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
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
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
      v.object({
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
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
              sharing: v.pipe(
                v.picklist(['public', 'private']),
                v.description('public or private'),
              ),
              title: v.pipe(v.string(), v.description('Title of the playlist')),
              tracks: v.pipe(
                v.array(v.object({ id: v.pipe(v.string(), v.description('SoundCloud track id')) })),
                v.description('List of tracks to add to playlist'),
              ),
            }),
          ),
        ),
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
    ),
  getResolve: oc
    .route({
      method: 'GET',
      path: '/resolve',
      tags: ['miscellaneous'],
      summary: 'Resolves soundcloud.com URLs to Resource URLs to use with the API.',
    })
    .input(v.object({ url: v.string() })),
  getTracks: oc
    .route({
      method: 'GET',
      path: '/tracks',
      tags: ['search'],
      summary: 'Performs a track search based on a query',
      successDescription: 'Success',
    })
    .input(
      v.object({
        q: v.string(),
        ids: v.optional(v.string()),
        genres: v.optional(v.string()),
        tags: v.optional(v.string()),
        bpm: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.object({
                from: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Return tracks with at least this bpm value'),
                  v.metadata({ examples: [123] }),
                ),
                to: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Return tracks with at most this bpm value'),
                  v.metadata({ examples: [456] }),
                ),
              }),
            ),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.object({
                from: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Return tracks with at least this duration value'),
                  v.metadata({ examples: [123456] }),
                ),
                to: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Return tracks with at most this duration value'),
                  v.metadata({ examples: [456789] }),
                ),
              }),
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.object({
                from: v.pipe(
                  v.string(),
                  v.description(
                    '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
                  ),
                  v.metadata({ examples: ['2020-12-24T00:00:00.000Z'] }),
                ),
                to: v.pipe(
                  v.string(),
                  v.description(
                    '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
                  ),
                  v.metadata({ examples: ['2020-12-26T00:00:00.000Z'] }),
                ),
              }),
            ),
          ),
        ),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        secret_token: v.optional(v.string()),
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        track: v.optional(
          v.object({
            commentable: v.optional(v.boolean(), true),
            description: v.optional(v.string()),
            downloadable: v.optional(v.boolean(), true),
            embeddable_by: v.optional(
              v.pipe(
                v.picklist(['all', 'me', 'none']),
                v.description('who can embed this track "all", "me", or "none"'),
              ),
            ),
            genre: v.optional(v.string()),
            isrc: v.optional(v.string()),
            label_name: v.optional(v.string()),
            license: v.optional(
              v.pipe(
                v.picklist([
                  'no-rights-reserved',
                  'all-rights-reserved',
                  'cc-by',
                  'cc-by-nc',
                  'cc-by-nd',
                  'cc-by-sa',
                  'cc-by-nc-nd',
                  'cc-by-nc-sa',
                ]),
                v.description(
                  'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
                ),
              ),
            ),
            permalink: v.optional(v.string()),
            purchase_url: v.optional(v.string()),
            release: v.optional(v.string()),
            release_date: v.optional(
              v.pipe(
                v.string(),
                v.description('string, formatted as yyyy-mm-dd, representing release date'),
              ),
            ),
            sharing: v.optional(v.picklist(['public', 'private']), 'public'),
            streamable: v.optional(v.boolean(), true),
            tag_list: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
                ),
              ),
            ),
            title: v.optional(v.string()),
          }),
        ),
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
      v.object({
        track_id: v.pipe(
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
      v.object({
        track_id: v.pipe(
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        track_id: v.pipe(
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
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        secret_token: v.optional(v.string()),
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
      v.object({
        q: v.string(),
        ids: v.optional(v.string()),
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
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        user_id: v.pipe(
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
      v.object({
        user_id: v.pipe(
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
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        user_id: v.pipe(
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
      v.object({
        user_id: v.pipe(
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
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        following_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        user_id: v.pipe(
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
    ),
}

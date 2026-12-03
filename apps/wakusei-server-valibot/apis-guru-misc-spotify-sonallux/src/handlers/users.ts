import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PagingPlaylistObjectSchema,
  PlaylistObjectSchema,
  PublicUserObjectSchema,
} from '../components'

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}',
    tags: ['Users'],
    summary: "Get User's Profile\n",
    description: 'Get public profile information about a Spotify user.\n',
    successDescription: 'A user',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.description(
          "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
        ),
        v.metadata({ examples: ['smedjan'] }),
      ),
    }),
  )
  .output(PublicUserObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPlaylists = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/playlists',
    tags: ['Playlists', 'Users'],
    summary: "Get User's Playlists\n",
    description: 'Get a list of the playlists owned or followed by a Spotify user.\n',
    successDescription: 'A paged set of playlists',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.description(
          "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
        ),
        v.metadata({ examples: ['smedjan'] }),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.description(
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          ),
          v.metadata({ examples: [10], default: 20 }),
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
          v.description(
            'The index of the first playlist to return. Default:\n0 (the first object). Maximum offset: 100.000\\. Use with `limit` to get the\nnext set of playlists.\n',
          ),
          v.metadata({ examples: [5], default: 0 }),
        ),
      ),
    }),
  )
  .output(PagingPlaylistObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPlaylists = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/playlists',
    tags: ['Playlists', 'Library'],
    summary: 'Create Playlist\n',
    description:
      'Create a playlist for a Spotify user. (The playlist will be empty until\nyou [add tracks](/documentation/web-api/reference/#/operations/add-tracks-to-playlist).)\n',
    successStatus: 201,
    successDescription: 'A playlist',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.description(
          "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
        ),
        v.metadata({ examples: ['smedjan'] }),
      ),
      collaborative: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/general/guides/authorization-guide/#list-of-scopes)._\n',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'value for playlist description as displayed in Spotify Clients and in the Web API.\n',
          ),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.\n',
        ),
      ),
      public: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Defaults to `true`. If `true` the playlist will be public, if `false` it will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/general/guides/authorization-guide/#list-of-scopes)\n',
          ),
        ),
      ),
    }),
  )
  .output(PlaylistObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

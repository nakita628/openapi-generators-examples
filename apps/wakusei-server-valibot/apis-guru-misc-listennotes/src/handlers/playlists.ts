import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlaylistResponseSchema, PlaylistsResponseSchema } from '../components'

export const getPlaylists = os
  .route({
    method: 'GET',
    path: '/playlists',
    tags: ['Playlist API'],
    summary: 'Fetch a list of your playlists.',
    description:
      'This endpoint returns same data as listennotes.com/listen under your account.\nYou can use the **page** parameter to do pagination and fetch more playlists.\n',
  })
  .input(
    v.object({
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a']),
            'recent_added_first',
          ),
          v.metadata({ examples: ['recent_added_first'] }),
        ),
      ),
      page: v.optional(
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
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
    }),
  )
  .output(PlaylistsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsId = os
  .route({
    method: 'GET',
    path: '/playlists/{id}',
    tags: ['Playlist API'],
    summary: "Fetch a playlist's info and items (i.e., episodes or podcasts).",
    description:
      'A playlist can be an episode list (i.e., all items are episodes) or a podcast list (i.e., all items are podcasts),\nwhich is essentially the same as those created via listennotes.com/listen/.\nThis endpoint fetches a list of items (i.e., episodes or podcasts) in the playlist.\nYou can use the **last_pub_date_ms** parameter to do pagination and fetch more items.\nA playlist can be **public** (discoverable on ListenNotes.com),\n**unlisted** (accessible to anyone who knows the playlist id),\nor **private** (accessible to its owner).\nYou can fetch all playlists created by you, and **public** / **unlisted** playlists created by others.\n',
  })
  .input(
    v.object({
      id: v.string(),
      type: v.optional(
        v.pipe(
          v.optional(v.picklist(['episode_list', 'podcast_list']), 'episode_list'),
          v.metadata({ examples: ['episode_list'] }),
        ),
      ),
      last_timestamp_ms: v.optional(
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
          v.metadata({ examples: [0], default: 0 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist([
              'recent_added_first',
              'oldest_added_first',
              'recent_published_first',
              'oldest_published_first',
            ]),
            'recent_added_first',
          ),
          v.metadata({ examples: ['recent_added_first'] }),
        ),
      ),
    }),
  )
  .output(PlaylistResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      sort: z
        .enum(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a'])
        .default('recent_added_first')
        .meta({ examples: ['recent_added_first'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      type: z
        .enum(['episode_list', 'podcast_list'])
        .default('episode_list')
        .meta({ examples: ['episode_list'] })
        .exactOptional(),
      last_timestamp_ms: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
      sort: z
        .enum([
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
        ])
        .default('recent_added_first')
        .meta({ examples: ['recent_added_first'] })
        .exactOptional(),
    }),
  )
  .output(PlaylistResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

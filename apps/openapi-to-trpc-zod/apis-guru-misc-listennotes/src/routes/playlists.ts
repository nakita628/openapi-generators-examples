import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlaylistResponseSchema, PlaylistsResponseSchema } from '../components'

const t = initTRPC.create()

export const playlistsRouter = t.router({
  getPlaylists: t.procedure
    .input(
      z.object({
        sort: z
          .enum(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a'])
          .default('recent_added_first')
          .meta({ examples: ['recent_added_first'] })
          .exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(PlaylistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z
          .enum(['episode_list', 'podcast_list'])
          .default('episode_list')
          .meta({ examples: ['episode_list'] })
          .exactOptional(),
        last_timestamp_ms: z
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

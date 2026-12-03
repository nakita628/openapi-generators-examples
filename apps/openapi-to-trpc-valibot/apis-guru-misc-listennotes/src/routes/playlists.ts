import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlaylistResponseSchema, PlaylistsResponseSchema } from '../components'

const t = initTRPC.create()

export const playlistsRouter = t.router({
  getPlaylists: t.procedure
    .input(
      v.object({
        sort: v.pipe(
          v.optional(
            v.picklist(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a']),
            'recent_added_first',
          ),
          v.metadata({ examples: ['recent_added_first'] }),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(PlaylistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.pipe(
          v.optional(v.picklist(['episode_list', 'podcast_list']), 'episode_list'),
          v.metadata({ examples: ['episode_list'] }),
        ),
        last_timestamp_ms: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        sort: v.pipe(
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
      }),
    )
    .output(PlaylistResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

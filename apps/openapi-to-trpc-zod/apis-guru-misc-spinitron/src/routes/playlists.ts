import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BaseIndexResponseSchema, PlaylistSchema } from '../components'

const t = initTRPC.create()

export const playlistsRouter = t.router({
  getPlaylists: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        show_id: z.int().exactOptional(),
        persona_id: z.int().exactOptional(),
        count: z.int().min(1).default(20).exactOptional(),
        page: z.int().min(1).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseIndexResponseSchema,
        z.object({ items: z.array(PlaylistSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        fields: z.array(z.string()).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

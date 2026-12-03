import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const likesRouter = t.router({
  postLikesPlaylistsPlaylistId: t.procedure
    .input(z.object({ playlist_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLikesPlaylistsPlaylistId: t.procedure
    .input(z.object({ playlist_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLikesTracksTrackId: t.procedure.input(z.object({ track_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteLikesTracksTrackId: t.procedure.input(z.object({ track_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

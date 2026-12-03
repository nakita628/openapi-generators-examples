import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const repostsRouter = t.router({
  postRepostsPlaylistsPlaylistId: t.procedure
    .input(z.object({ playlist_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepostsPlaylistsPlaylistId: t.procedure
    .input(z.object({ playlist_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepostsTracksTrackId: t.procedure.input(z.object({ track_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteRepostsTracksTrackId: t.procedure.input(z.object({ track_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

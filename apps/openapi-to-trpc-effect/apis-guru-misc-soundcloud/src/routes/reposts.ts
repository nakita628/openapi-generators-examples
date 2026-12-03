import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const repostsRouter = t.router({
  postRepostsPlaylistsPlaylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playlist_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepostsPlaylistsPlaylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playlist_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepostsTracksTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ track_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepostsTracksTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ track_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

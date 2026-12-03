import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const likesRouter = t.router({
  postLikesPlaylistsPlaylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playlist_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLikesPlaylistsPlaylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playlist_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLikesTracksTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ track_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLikesTracksTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ track_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

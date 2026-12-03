import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const staticRouter = t.router({
  getStaticWebVideosFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticWebVideosPrivateFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String,
          videoFileToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticStreamingPlaylistsHlsFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticStreamingPlaylistsHlsPrivateFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String,
          videoFileToken: Schema.optionalKey(Schema.String),
          reinjectVideoFileToken: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

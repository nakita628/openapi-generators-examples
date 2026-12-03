import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IdSchema, ShortUUIDSchema, UUIDv4Schema } from '../components'

const t = initTRPC.create()

export const downloadRouter = t.router({
  getDownloadVideosGenerateVideoIdOrUUID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          videoFileIds: Schema.Array(Schema.Number.check(Schema.isInt())),
          videoFileToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

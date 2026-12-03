import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VideoGameBaseResponseSchema, VideoGameFullResponseSchema } from '../components'

const t = initTRPC.create()

export const videoGameRouter = t.router({
  getVideoGame: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoGameFullResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideoGameSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoGameBaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideoGameSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort: Schema.optionalKey(Schema.String),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoGameBaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

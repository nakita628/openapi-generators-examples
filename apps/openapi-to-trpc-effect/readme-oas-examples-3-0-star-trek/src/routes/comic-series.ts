import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ComicSeriesBaseResponseSchema, ComicSeriesFullResponseSchema } from '../components'

const t = initTRPC.create()

export const comicSeriesRouter = t.router({
  getComicSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ComicSeriesFullResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComicSeriesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ComicSeriesBaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComicSeriesSearch: t.procedure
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
    .output(Schema.toStandardSchemaV1(ComicSeriesBaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

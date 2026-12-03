import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BookCollectionBaseResponseSchema, BookCollectionFullResponseSchema } from '../components'

const t = initTRPC.create()

export const bookCollectionRouter = t.router({
  getBookCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookCollectionFullResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookCollectionSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookCollectionBaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookCollectionSearch: t.procedure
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
    .output(Schema.toStandardSchemaV1(BookCollectionBaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

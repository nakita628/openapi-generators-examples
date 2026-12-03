import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { HistoryRecordSchema, HistoryRecordsSchema, ItemSchema, ItemsSchema } from '../components'

const t = initTRPC.create()

export const ItemsRouter = t.router({
  getItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Items: Schema.optionalKey(Schema.Array(ItemSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Items: Schema.optionalKey(Schema.Array(ItemSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ItemID: Schema.String.check(Schema.isUUID()),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ItemID: Schema.String.check(Schema.isUUID()),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Items: Schema.optionalKey(Schema.Array(ItemSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ItemID: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ItemID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemsItemIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ItemID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

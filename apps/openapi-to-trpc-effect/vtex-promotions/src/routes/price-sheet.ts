import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SavepriceRequestSchema } from '../components'

const t = initTRPC.create()

export const priceSheetRouter = t.router({
  postPriceSheet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }),
          body: Schema.Array(SavepriceRequestSchema).annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetAllPagePageSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }),
          page: Schema.String,
          pageSize: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPriceSheetContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }),
          id: Schema.Number.check(Schema.isInt32()),
          itemId: Schema.Number.check(Schema.isInt32()),
          salesChannel: Schema.Number.check(Schema.isInt32()),
          sellerId: Schema.String,
          validFrom: Schema.String,
          validTo: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }),
          skuId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePriceSheetSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }),
          skuId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetSkuIdTradePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }),
          skuId: Schema.String,
          tradePolicy: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

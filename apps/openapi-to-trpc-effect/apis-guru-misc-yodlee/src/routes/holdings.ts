import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  HoldingAssetClassificationListResponseSchema,
  HoldingResponseSchema,
  HoldingSecuritiesResponseSchema,
  HoldingTypeListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const holdingsRouter = t.router({
  getHoldings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          'assetClassification.classificationType': Schema.optionalKey(Schema.String),
          classificationValue: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          providerAccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HoldingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoldingsAssetClassificationList: t.procedure
    .output(Schema.toStandardSchemaV1(HoldingAssetClassificationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoldingsHoldingTypeList: t.procedure
    .output(Schema.toStandardSchemaV1(HoldingTypeListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoldingsSecurities: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ holdingId: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(HoldingSecuritiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

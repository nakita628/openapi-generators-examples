import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DerivedHoldingSummaryResponseSchema,
  DerivedNetworthResponseSchema,
  DerivedTransactionSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const derivedRouter = t.router({
  getDerivedHoldingSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.optionalKey(Schema.String),
          classificationType: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DerivedHoldingSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDerivedNetworth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          interval: Schema.optionalKey(Schema.String),
          skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          toDate: Schema.optionalKey(Schema.String),
          top: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DerivedNetworthResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDerivedTransactionSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(Schema.String),
          categoryType: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          groupBy: Schema.String,
          include: Schema.optionalKey(Schema.String),
          includeUserCategory: Schema.optionalKey(Schema.Boolean),
          interval: Schema.optionalKey(Schema.String),
          toDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DerivedTransactionSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

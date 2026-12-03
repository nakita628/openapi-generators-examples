import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Correlation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Indices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchanges: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['binance'] }),
          ),
          timeHorizon: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['daily'] }),
          ),
          lowCap: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvestorGrades: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketIndicator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Price: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PricePrediction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuantmetricsTier1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuantmetricsTier2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResistanceSupport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScenarioAnalysis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Sentiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_ids: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          token_names: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'],
            }),
          ),
          token_symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['bds, bds, btc'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TraderGrades: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingIndicator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

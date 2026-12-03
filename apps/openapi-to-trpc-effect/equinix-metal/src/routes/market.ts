import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotPricesHistoryReportSchema,
} from '../components'

const t = initTRPC.create()

export const marketRouter = t.router({
  getMarketSpotPrices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facility: Schema.optionalKey(Schema.String),
          plan: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpotMarketPricesListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketSpotPricesHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facility: Schema.String,
          plan: Schema.String,
          metro: Schema.optionalKey(Schema.String),
          from: Schema.String,
          until: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpotPricesHistoryReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketSpotPricesMetros: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metro: Schema.optionalKey(Schema.String),
          plan: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpotMarketPricesPerMetroListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

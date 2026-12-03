import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CurrenciesHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pairs: Schema.String,
          start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          interval: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesHistorySupported: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pairs: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RateResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesRateSupported: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pairs: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SummaryResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesSummarySupported: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metals: Schema.String,
          start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          interval: Schema.optionalKey(Schema.String),
          historicalfx: Schema.optionalKey(Schema.Boolean),
          currency: Schema.optionalKey(Schema.String),
          unitofmeasure: Schema.optionalKey(
            Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metals: Schema.String,
          currency: Schema.optionalKey(Schema.String),
          unitofmeasure: Schema.optionalKey(
            Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SummaryResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkSupported: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metals: Schema.String,
          start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          interval: Schema.optionalKey(Schema.String),
          historicalfx: Schema.optionalKey(Schema.Boolean),
          currency: Schema.optionalKey(Schema.String),
          unitofmeasure: Schema.optionalKey(
            Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotPerformance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metals: Schema.String,
          currency: Schema.optionalKey(Schema.String),
          unitofmeasure: Schema.optionalKey(
            Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotPerformanceAnnual: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metals: Schema.String,
          currency: Schema.optionalKey(Schema.String),
          unitofmeasure: Schema.optionalKey(
            Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          years: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotRatioHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pairs: Schema.String,
          start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          interval: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotRatioSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pairs: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SummaryResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metals: Schema.String,
          currency: Schema.optionalKey(Schema.String),
          unitofmeasure: Schema.optionalKey(
            Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SummaryResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotSupported: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSupportedCurrency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

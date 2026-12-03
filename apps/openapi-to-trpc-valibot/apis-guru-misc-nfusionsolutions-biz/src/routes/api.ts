import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CurrenciesHistory: t.procedure
    .input(
      v.object({
        pairs: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    )
    .output(v.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesHistorySupported: t.procedure
    .input(v.partial(v.object({ format: v.picklist(['json', 'xml']) })))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesRate: t.procedure
    .input(v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }))
    .output(v.array(RateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesRateSupported: t.procedure
    .input(v.partial(v.object({ format: v.picklist(['json', 'xml']) })))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesSummary: t.procedure
    .input(v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }))
    .output(v.array(SummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesSummarySupported: t.procedure
    .input(v.partial(v.object({ format: v.picklist(['json', 'xml']) })))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkHistory: t.procedure
    .input(
      v.object({
        metals: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval: v.optional(v.string()),
        historicalfx: v.optional(v.boolean()),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    )
    .output(v.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkSummary: t.procedure
    .input(
      v.object({
        metals: v.string(),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    )
    .output(v.array(SummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkSupported: t.procedure
    .input(v.partial(v.object({ format: v.picklist(['json', 'xml']) })))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotHistory: t.procedure
    .input(
      v.object({
        metals: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval: v.optional(v.string()),
        historicalfx: v.optional(v.boolean()),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    )
    .output(v.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotPerformance: t.procedure
    .input(
      v.object({
        metals: v.string(),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    )
    .output(v.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotPerformanceAnnual: t.procedure
    .input(
      v.object({
        metals: v.string(),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
        years: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotRatioHistory: t.procedure
    .input(
      v.object({
        pairs: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    )
    .output(v.array(IntervalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotRatioSummary: t.procedure
    .input(v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }))
    .output(v.array(SummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotSummary: t.procedure
    .input(
      v.object({
        metals: v.string(),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    )
    .output(v.array(SummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotSupported: t.procedure
    .input(v.partial(v.object({ format: v.picklist(['json', 'xml']) })))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSupportedCurrency: t.procedure
    .input(v.partial(v.object({ format: v.picklist(['json', 'xml']) })))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

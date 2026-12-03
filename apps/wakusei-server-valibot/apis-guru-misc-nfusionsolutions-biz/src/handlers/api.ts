import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from '../components'

export const getApiV1CurrenciesHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/Currencies/history',
    tags: ['Currencies'],
    summary: 'Get historical prices for requested currency pairs',
    description:
      'Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CurrenciesHistorySupported = os
  .route({
    method: 'GET',
    path: '/api/v1/Currencies/history/supported',
    tags: ['Currencies'],
    summary: 'Get list of currency pairs supported by the history endpoint',
    description:
      'Only the currency pairs in the direction noted can be used with the history endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD',
    successDescription: 'Success',
  })
  .input(v.object({ format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CurrenciesRate = os
  .route({
    method: 'GET',
    path: '/api/v1/Currencies/rate',
    tags: ['Currencies'],
    summary: 'Get latest mid rate for requested currency pairs',
    description: 'Current Mid Rate',
    successDescription: 'Success',
  })
  .input(v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(RateResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CurrenciesRateSupported = os
  .route({
    method: 'GET',
    path: '/api/v1/Currencies/rate/supported',
    tags: ['Currencies'],
    summary: 'Get list of currencies supported by the rate endpoint',
    description:
      'Any of the currencies in this list can be paired with any other currency in this list when supplied to the Rate endpoint.\r\nFor example: USD/CAD,CAD/USD,USD/EUR,EUR/CAD',
    successDescription: 'Success',
  })
  .input(v.object({ format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CurrenciesSummary = os
  .route({
    method: 'GET',
    path: '/api/v1/Currencies/summary',
    tags: ['Currencies'],
    summary: 'Get latest Summary for requested currency pairs',
    description: 'Current and daily summary information combined into a single quote',
    successDescription: 'Success',
  })
  .input(v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(SummaryResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CurrenciesSummarySupported = os
  .route({
    method: 'GET',
    path: '/api/v1/Currencies/summary/supported',
    tags: ['Currencies'],
    summary: 'Get list of currency pairs supported by the Summary endpoint',
    description:
      'Only the currency pairs in the direction noted can be used with the Summary endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD',
    successDescription: 'Success',
  })
  .input(v.object({ format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsBenchmarkHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/benchmark/history',
    tags: ['Metals'],
    summary: 'Get historical benchmark prices for requested metals',
    description:
      "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.\r\n\r\nThe historicalfx flag is used to determine whether to apply today's fx rates to a historical period, or to apply the historical rates from that same time frame.",
    successDescription: 'Success',
  })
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
      historicalfx: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      currency: v.optional(v.string()),
      unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .output(v.array(IntervalCollectionResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsBenchmarkSummary = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/benchmark/summary',
    tags: ['Metals'],
    summary: 'Get latest Benchmark prices for requested metals',
    description: 'Benchmark price information',
    successDescription: 'Success',
  })
  .input(
    v.object({
      metals: v.string(),
      currency: v.optional(v.string()),
      unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .output(v.array(SummaryResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsBenchmarkSupported = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/benchmark/supported',
    tags: ['Metals'],
    summary: 'Get list of symbols supported by the benchmark endpoints',
    successDescription: 'Success',
  })
  .input(v.object({ format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsSpotHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/spot/history',
    tags: ['Metals'],
    summary: 'Get historical Spot prices for requested metals',
    description:
      "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.\r\n\r\nThe historicalfx flag is used to determine whether to apply today's fx rates to a historical period, or to apply the historical rates from that same time frame.",
    successDescription: 'Success',
  })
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
      historicalfx: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      currency: v.optional(v.string()),
      unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .output(v.array(IntervalCollectionResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsSpotPerformance = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/spot/performance',
    tags: ['Metals'],
    summary: 'Get Historical Performance for requested metals',
    description: 'Historical Performance information',
    successDescription: 'Success',
  })
  .input(
    v.object({
      metals: v.string(),
      currency: v.optional(v.string()),
      unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .output(v.array(IntervalCollectionResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsSpotPerformanceAnnual = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/spot/performance/annual',
    tags: ['Metals'],
    summary: 'Get Historical Annual Performance for requested metals',
    description: 'Annual Historical Performance information',
    successDescription: 'Success',
  })
  .input(
    v.object({
      metals: v.string(),
      currency: v.optional(v.string()),
      unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
      format: v.optional(v.picklist(['json', 'xml'])),
      years: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(IntervalCollectionResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsSpotRatioHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/spot/ratio/history',
    tags: ['Metals'],
    summary: 'Get historical Spot Ratio prices for requested metals',
    description:
      'Historical data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsSpotRatioSummary = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/spot/ratio/summary',
    tags: ['Metals'],
    summary: 'Get latest Spot Summary for requested metal ratios',
    description: 'Ratios between prices of two metals',
    successDescription: 'Success',
  })
  .input(v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(SummaryResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsSpotSummary = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/spot/summary',
    tags: ['Metals'],
    summary: 'Get latest Spot Summary for requested metals',
    description: 'Current and daily summary information combined into a single quote',
    successDescription: 'Success',
  })
  .input(
    v.object({
      metals: v.string(),
      currency: v.optional(v.string()),
      unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .output(v.array(SummaryResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsSpotSupported = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/spot/supported',
    tags: ['Metals'],
    summary: 'Get list of symbols supported by the spot endpoints',
    successDescription: 'Success',
  })
  .input(v.object({ format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetalsSupportedCurrency = os
  .route({
    method: 'GET',
    path: '/api/v1/Metals/supported/currency',
    tags: ['Metals'],
    summary: 'Get list of currencies supported by metals endpoints for currency conversion',
    successDescription: 'Success',
  })
  .input(v.object({ format: v.optional(v.picklist(['json', 'xml'])) }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

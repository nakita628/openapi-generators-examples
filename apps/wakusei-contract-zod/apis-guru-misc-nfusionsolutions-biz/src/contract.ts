import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from './components'

export const contract = {
  getApiV1CurrenciesHistory: oc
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
      z.object({
        pairs: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema)),
  getApiV1CurrenciesHistorySupported: oc
    .route({
      method: 'GET',
      path: '/api/v1/Currencies/history/supported',
      tags: ['Currencies'],
      summary: 'Get list of currency pairs supported by the history endpoint',
      description:
        'Only the currency pairs in the direction noted can be used with the history endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD',
      successDescription: 'Success',
    })
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string())),
  getApiV1CurrenciesRate: oc
    .route({
      method: 'GET',
      path: '/api/v1/Currencies/rate',
      tags: ['Currencies'],
      summary: 'Get latest mid rate for requested currency pairs',
      description: 'Current Mid Rate',
      successDescription: 'Success',
    })
    .input(z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(RateResponseSchema)),
  getApiV1CurrenciesRateSupported: oc
    .route({
      method: 'GET',
      path: '/api/v1/Currencies/rate/supported',
      tags: ['Currencies'],
      summary: 'Get list of currencies supported by the rate endpoint',
      description:
        'Any of the currencies in this list can be paired with any other currency in this list when supplied to the Rate endpoint.\r\nFor example: USD/CAD,CAD/USD,USD/EUR,EUR/CAD',
      successDescription: 'Success',
    })
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string())),
  getApiV1CurrenciesSummary: oc
    .route({
      method: 'GET',
      path: '/api/v1/Currencies/summary',
      tags: ['Currencies'],
      summary: 'Get latest Summary for requested currency pairs',
      description: 'Current and daily summary information combined into a single quote',
      successDescription: 'Success',
    })
    .input(z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(SummaryResponseSchema)),
  getApiV1CurrenciesSummarySupported: oc
    .route({
      method: 'GET',
      path: '/api/v1/Currencies/summary/supported',
      tags: ['Currencies'],
      summary: 'Get list of currency pairs supported by the Summary endpoint',
      description:
        'Only the currency pairs in the direction noted can be used with the Summary endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD',
      successDescription: 'Success',
    })
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string())),
  getApiV1MetalsBenchmarkHistory: oc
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
      z.object({
        metals: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        historicalfx: z.stringbool().exactOptional(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema)),
  getApiV1MetalsBenchmarkSummary: oc
    .route({
      method: 'GET',
      path: '/api/v1/Metals/benchmark/summary',
      tags: ['Metals'],
      summary: 'Get latest Benchmark prices for requested metals',
      description: 'Benchmark price information',
      successDescription: 'Success',
    })
    .input(
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(SummaryResponseSchema)),
  getApiV1MetalsBenchmarkSupported: oc
    .route({
      method: 'GET',
      path: '/api/v1/Metals/benchmark/supported',
      tags: ['Metals'],
      summary: 'Get list of symbols supported by the benchmark endpoints',
      successDescription: 'Success',
    })
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string())),
  getApiV1MetalsSpotHistory: oc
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
      z.object({
        metals: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        historicalfx: z.stringbool().exactOptional(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema)),
  getApiV1MetalsSpotPerformance: oc
    .route({
      method: 'GET',
      path: '/api/v1/Metals/spot/performance',
      tags: ['Metals'],
      summary: 'Get Historical Performance for requested metals',
      description: 'Historical Performance information',
      successDescription: 'Success',
    })
    .input(
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema)),
  getApiV1MetalsSpotPerformanceAnnual: oc
    .route({
      method: 'GET',
      path: '/api/v1/Metals/spot/performance/annual',
      tags: ['Metals'],
      summary: 'Get Historical Annual Performance for requested metals',
      description: 'Annual Historical Performance information',
      successDescription: 'Success',
    })
    .input(
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        years: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema)),
  getApiV1MetalsSpotRatioHistory: oc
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
      z.object({
        pairs: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(IntervalCollectionResponseSchema)),
  getApiV1MetalsSpotRatioSummary: oc
    .route({
      method: 'GET',
      path: '/api/v1/Metals/spot/ratio/summary',
      tags: ['Metals'],
      summary: 'Get latest Spot Summary for requested metal ratios',
      description: 'Ratios between prices of two metals',
      successDescription: 'Success',
    })
    .input(z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(SummaryResponseSchema)),
  getApiV1MetalsSpotSummary: oc
    .route({
      method: 'GET',
      path: '/api/v1/Metals/spot/summary',
      tags: ['Metals'],
      summary: 'Get latest Spot Summary for requested metals',
      description: 'Current and daily summary information combined into a single quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.array(SummaryResponseSchema)),
  getApiV1MetalsSpotSupported: oc
    .route({
      method: 'GET',
      path: '/api/v1/Metals/spot/supported',
      tags: ['Metals'],
      summary: 'Get list of symbols supported by the spot endpoints',
      successDescription: 'Success',
    })
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string())),
  getApiV1MetalsSupportedCurrency: oc
    .route({
      method: 'GET',
      path: '/api/v1/Metals/supported/currency',
      tags: ['Metals'],
      summary: 'Get list of currencies supported by metals endpoints for currency conversion',
      successDescription: 'Success',
    })
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional() }))
    .output(z.array(z.string())),
}

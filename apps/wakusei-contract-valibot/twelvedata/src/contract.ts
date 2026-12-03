import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AdjustEnumSchema,
  Advanced200ResponseSchema,
  AdvancedRequestValueSchema,
  DirectionEnumSchema,
  DividendsCalendarItemSchema,
  EndpointEnumSchema,
  FormatEnumSchema,
  FormatMoneyMarketFundsListEnumSchema,
  GetAnalystRatingsLight200ResponseSchema,
  GetAnalystRatingsUsEquities200ResponseSchema,
  GetApiUsage200ResponseSchema,
  GetBalanceSheet200ResponseSchema,
  GetBalanceSheetConsolidated200ResponseSchema,
  GetBonds200ResponseSchema,
  GetCashFlow200ResponseSchema,
  GetCashFlowConsolidated200ResponseSchema,
  GetCommodities200ResponseSchema,
  GetCountries200ResponseSchema,
  GetCrossListings200ResponseSchema,
  GetCryptocurrencies200ResponseSchema,
  GetCryptocurrencyExchanges200ResponseSchema,
  GetCurrencyConversion200ResponseSchema,
  GetDirectHolders200ResponseSchema,
  GetDividends200ResponseSchema,
  GetETFsFamily200ResponseSchema,
  GetETFsList200ResponseSchema,
  GetETFsType200ResponseSchema,
  GetETFsWorld200ResponseSchema,
  GetETFsWorldComposition200ResponseSchema,
  GetETFsWorldPerformance200ResponseSchema,
  GetETFsWorldRisk200ResponseSchema,
  GetETFsWorldSummary200ResponseSchema,
  GetEarliestTimestamp200ResponseSchema,
  GetEarnings200ResponseSchema,
  GetEarningsCalendar200ResponseSchema,
  GetEarningsEstimate200ResponseSchema,
  GetEdgarFilingsArchive200ResponseSchema,
  GetEod200ResponseSchema,
  GetEpsRevisions200ResponseSchema,
  GetEpsTrend200ResponseSchema,
  GetEtf200ResponseSchema,
  GetExchangeRate200ResponseSchema,
  GetExchangeSchedule200ResponseSchema,
  GetExchanges200ResponseSchema,
  GetForexPairs200ResponseSchema,
  GetFundHolders200ResponseSchema,
  GetFunds200ResponseSchema,
  GetGrowthEstimates200ResponseSchema,
  GetIncomeStatement200ResponseSchema,
  GetIncomeStatementConsolidated200ResponseSchema,
  GetInsiderTransactions200ResponseSchema,
  GetInstitutionalHolders200ResponseSchema,
  GetInstrumentType200ResponseSchema,
  GetIntervals200ResponseSchema,
  GetIpoCalendar200ResponseValueInnerSchema,
  GetKeyExecutives200ResponseSchema,
  GetLastChanges200ResponseSchema,
  GetLogo200ResponseSchema,
  GetMarketCap200ResponseSchema,
  GetMoneyMarketFundsList200ResponseSchema,
  GetMoneyMarketFundsWorld200ResponseSchema,
  GetMutualFundsFamily200ResponseSchema,
  GetMutualFundsList200ResponseSchema,
  GetMutualFundsType200ResponseSchema,
  GetMutualFundsWorld200ResponseSchema,
  GetMutualFundsWorldComposition200ResponseSchema,
  GetMutualFundsWorldPerformance200ResponseSchema,
  GetMutualFundsWorldPurchaseInfo200ResponseSchema,
  GetMutualFundsWorldRatings200ResponseSchema,
  GetMutualFundsWorldRisk200ResponseSchema,
  GetMutualFundsWorldSummary200ResponseSchema,
  GetMutualFundsWorldSustainability200ResponseSchema,
  GetPrice200ResponseSchema,
  GetPriceTarget200ResponseSchema,
  GetProfile200ResponseSchema,
  GetQuote200ResponseSchema,
  GetRecommendations200ResponseSchema,
  GetRevenueEstimate200ResponseSchema,
  GetSourceSanctionedEntities200ResponseSchema,
  GetSplits200ResponseSchema,
  GetStatistics200ResponseSchema,
  GetStocks200ResponseSchema,
  GetSymbolSearch200ResponseSchema,
  GetTaxInfo200ResponseSchema,
  GetTechnicalIndicators200ResponseSchema,
  GetTimeSeries200ResponseSchema,
  GetTimeSeriesAd200ResponseSchema,
  GetTimeSeriesAdOsc200ResponseSchema,
  GetTimeSeriesAdd200ResponseSchema,
  GetTimeSeriesAdx200ResponseSchema,
  GetTimeSeriesAdxr200ResponseSchema,
  GetTimeSeriesApo200ResponseSchema,
  GetTimeSeriesAroon200ResponseSchema,
  GetTimeSeriesAroonOsc200ResponseSchema,
  GetTimeSeriesAtr200ResponseSchema,
  GetTimeSeriesAvg200ResponseSchema,
  GetTimeSeriesAvgPrice200ResponseSchema,
  GetTimeSeriesBBands200ResponseSchema,
  GetTimeSeriesBeta200ResponseSchema,
  GetTimeSeriesBop200ResponseSchema,
  GetTimeSeriesCci200ResponseSchema,
  GetTimeSeriesCeil200ResponseSchema,
  GetTimeSeriesCmo200ResponseSchema,
  GetTimeSeriesCoppock200ResponseSchema,
  GetTimeSeriesCorrel200ResponseSchema,
  GetTimeSeriesCross200ResponseSchema,
  GetTimeSeriesCrsi200ResponseSchema,
  GetTimeSeriesDema200ResponseSchema,
  GetTimeSeriesDiv200ResponseSchema,
  GetTimeSeriesDpo200ResponseSchema,
  GetTimeSeriesDx200ResponseSchema,
  GetTimeSeriesEma200ResponseSchema,
  GetTimeSeriesExp200ResponseSchema,
  GetTimeSeriesFloor200ResponseSchema,
  GetTimeSeriesHeikinashiCandles200ResponseSchema,
  GetTimeSeriesHlc3200ResponseSchema,
  GetTimeSeriesHtDcPeriod200ResponseSchema,
  GetTimeSeriesHtDcPhase200ResponseSchema,
  GetTimeSeriesHtPhasor200ResponseSchema,
  GetTimeSeriesHtSine200ResponseSchema,
  GetTimeSeriesHtTrendMode200ResponseSchema,
  GetTimeSeriesHtTrendline200ResponseSchema,
  GetTimeSeriesIchimoku200ResponseSchema,
  GetTimeSeriesKama200ResponseSchema,
  GetTimeSeriesKeltner200ResponseSchema,
  GetTimeSeriesKst200ResponseSchema,
  GetTimeSeriesLinearReg200ResponseSchema,
  GetTimeSeriesLinearRegAngle200ResponseSchema,
  GetTimeSeriesLinearRegIntercept200ResponseSchema,
  GetTimeSeriesLinearRegSlope200ResponseSchema,
  GetTimeSeriesLn200ResponseSchema,
  GetTimeSeriesLog10200ResponseSchema,
  GetTimeSeriesMa200ResponseSchema,
  GetTimeSeriesMacd200ResponseSchema,
  GetTimeSeriesMacdExt200ResponseSchema,
  GetTimeSeriesMacdSlope200ResponseSchema,
  GetTimeSeriesMama200ResponseSchema,
  GetTimeSeriesMax200ResponseSchema,
  GetTimeSeriesMaxIndex200ResponseSchema,
  GetTimeSeriesMcGinleyDynamic200ResponseSchema,
  GetTimeSeriesMedPrice200ResponseSchema,
  GetTimeSeriesMfi200ResponseSchema,
  GetTimeSeriesMidPoint200ResponseSchema,
  GetTimeSeriesMidPrice200ResponseSchema,
  GetTimeSeriesMin200ResponseSchema,
  GetTimeSeriesMinIndex200ResponseSchema,
  GetTimeSeriesMinMax200ResponseSchema,
  GetTimeSeriesMinMaxIndex200ResponseSchema,
  GetTimeSeriesMinusDI200ResponseSchema,
  GetTimeSeriesMinusDM200ResponseSchema,
  GetTimeSeriesMom200ResponseSchema,
  GetTimeSeriesMult200ResponseSchema,
  GetTimeSeriesNatr200ResponseSchema,
  GetTimeSeriesObv200ResponseSchema,
  GetTimeSeriesPercentB200ResponseSchema,
  GetTimeSeriesPivotPointsHL200ResponseSchema,
  GetTimeSeriesPlusDI200ResponseSchema,
  GetTimeSeriesPlusDM200ResponseSchema,
  GetTimeSeriesPpo200ResponseSchema,
  GetTimeSeriesRoc200ResponseSchema,
  GetTimeSeriesRocp200ResponseSchema,
  GetTimeSeriesRocr100200ResponseSchema,
  GetTimeSeriesRocr200ResponseSchema,
  GetTimeSeriesRsi200ResponseSchema,
  GetTimeSeriesRvol200ResponseSchema,
  GetTimeSeriesSar200ResponseSchema,
  GetTimeSeriesSarExt200ResponseSchema,
  GetTimeSeriesSma200ResponseSchema,
  GetTimeSeriesSqrt200ResponseSchema,
  GetTimeSeriesStdDev200ResponseSchema,
  GetTimeSeriesStoch200ResponseSchema,
  GetTimeSeriesStochF200ResponseSchema,
  GetTimeSeriesStochRsi200ResponseSchema,
  GetTimeSeriesSub200ResponseSchema,
  GetTimeSeriesSum200ResponseSchema,
  GetTimeSeriesSuperTrend200ResponseSchema,
  GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema,
  GetTimeSeriesT3ma200ResponseSchema,
  GetTimeSeriesTRange200ResponseSchema,
  GetTimeSeriesTema200ResponseSchema,
  GetTimeSeriesTrima200ResponseSchema,
  GetTimeSeriesTsf200ResponseSchema,
  GetTimeSeriesTypPrice200ResponseSchema,
  GetTimeSeriesUltOsc200ResponseSchema,
  GetTimeSeriesVar200ResponseSchema,
  GetTimeSeriesVwap200ResponseSchema,
  GetTimeSeriesWclPrice200ResponseSchema,
  GetTimeSeriesWillR200ResponseSchema,
  GetTimeSeriesWma200ResponseSchema,
  IntervalEnumSchema,
  MaTypeEnumSchema,
  MarketEnumSchema,
  MarketMoversResponseBodySchema,
  MarketStateResponseItemSchema,
  OrderEnumSchema,
  PeriodEarningsEnumSchema,
  PeriodEnumSchema,
  PressReleasesListParameters200ResponseSchema,
  RangeEnumSchema,
  RangeSplitsEnumSchema,
  RatingChangeEnumSchema,
  SeriesTypeEnumSchema,
  SeriesTypeStochrsiEnumSchema,
  SourceEnumSchema,
  SplitsCalendarResponseItemSchema,
  TypeEnumSchema,
} from './components'

export const contract = {
  getAd: oc
    .route({
      method: 'GET',
      path: '/ad',
      tags: ['technical_indicator'],
      summary: 'Accumulation/distribution',
      description:
        'The Accumulation/Distribution (AD) endpoint provides data on the cumulative money flow into and out of a financial instrument, using its closing price, price range, and trading volume. This endpoint returns the AD line, which helps users identify potential buying or selling pressure and assess the strength of price movements.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAd200ResponseSchema),
  getAdd: oc
    .route({
      method: 'GET',
      path: '/add',
      tags: ['technical_indicator'],
      summary: 'Addition',
      description:
        'The Addition (ADD) endpoint calculates the sum of two input data series, such as technical indicators or price data, and returns the combined result. This endpoint is useful for users who need to aggregate data points to create custom indicators or analyze the combined effect of multiple data series in financial analysis.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type_1: v.optional(SeriesTypeEnumSchema),
        series_type_2: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAdd200ResponseSchema),
  getAdosc: oc
    .route({
      method: 'GET',
      path: '/adosc',
      tags: ['technical_indicator'],
      summary: 'Accumulation/distribution oscillator',
      description:
        'The Accumulation/Distribution Oscillator endpoint (ADOSC) calculates a momentum indicator that highlights shifts in buying or selling pressure by analyzing price and volume data over different time frames. It returns numerical values that help users identify potential trend reversals in financial markets.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        fast_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '12',
          ),
        ),
        slow_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '26',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAdOsc200ResponseSchema),
  getAdx: oc
    .route({
      method: 'GET',
      path: '/adx',
      tags: ['technical_indicator'],
      summary: 'Average directional index',
      description:
        'The Average Directional Index (ADX) endpoint provides data on the strength of a market trend, regardless of its direction. It returns a numerical value that helps users identify whether a market is trending or moving sideways.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAdx200ResponseSchema),
  getAdxr: oc
    .route({
      method: 'GET',
      path: '/adxr',
      tags: ['technical_indicator'],
      summary: 'Average directional movement index rating',
      description:
        'The Average Directional Movement Index Rating (ADXR) endpoint provides a smoothed measure of trend strength for a specified financial instrument. It returns the ADXR values, which help users assess the consistency of a trend over a given period by reducing short-term fluctuations. This endpoint is useful for traders and analysts who need to evaluate the stability of market trends for better timing of entry and exit points in their trading strategies.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAdxr200ResponseSchema),
  getAnalystRatingsLight: oc
    .route({
      method: 'GET',
      path: '/analyst_ratings/light',
      tags: ['analysis'],
      summary: 'Analyst ratings snapshot',
      description:
        'The analyst ratings snapshot endpoint provides a streamlined summary of ratings from analyst firms for both US and international markets. It delivers essential data on analyst recommendations, including buy, hold, and sell ratings, allowing users to quickly assess the general sentiment of analysts towards a particular stock.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        rating_change: v.optional(RatingChangeEnumSchema),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        country: v.optional(v.string()),
      }),
    )
    .output(GetAnalystRatingsLight200ResponseSchema),
  getAnalystRatingsUsEquities: oc
    .route({
      method: 'GET',
      path: '/analyst_ratings/us_equities',
      tags: ['analysis'],
      summary: 'Analyst ratings US equities',
      description:
        'The analyst ratings US equities endpoint provides detailed information on analyst ratings for U.S. stocks. It returns data on the latest ratings issued by various analyst firms, including the rating itself, the firm issuing the rating, and any changes in the rating. This endpoint is useful for users tracking analyst opinions on U.S. equities, allowing them to see how professional analysts view the potential performance of specific stocks.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        rating_change: v.optional(RatingChangeEnumSchema),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
      }),
    )
    .output(GetAnalystRatingsUsEquities200ResponseSchema),
  getApiUsage: oc
    .route({
      method: 'GET',
      path: '/api_usage',
      tags: ['advanced'],
      summary: 'API usage',
      description:
        "The API Usage endpoint returns your API credit usage for the current minute (`current_usage`) and your plan's per-minute limit (`plan_limit`). API credits are counted per minute on every plan. Only the Basic plan has a daily cap of 800 API credits, which resets at midnight UTC. Paid plans have no daily limit, so `daily_usage` and `plan_daily_limit` are returned only on the Basic plan. Use this endpoint to check how close you are to your limit before sending more requests.",
    })
    .input(
      v.object({
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        timezone: v.optional(v.optional(v.string(), 'UTC')),
      }),
    )
    .output(GetApiUsage200ResponseSchema),
  getApo: oc
    .route({
      method: 'GET',
      path: '/apo',
      tags: ['technical_indicator'],
      summary: 'Absolute price oscillator',
      description:
        "The Absolute Price Oscillator (APO) endpoint calculates the difference between two specified moving averages of a financial instrument's price, providing data that helps users identify potential price trends and reversals. The response includes the calculated APO values over a specified time period, which can be used to track momentum changes and assess the strength of price movements.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        fast_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '12',
          ),
        ),
        slow_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '26',
          ),
        ),
        ma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesApo200ResponseSchema),
  getAroon: oc
    .route({
      method: 'GET',
      path: '/aroon',
      tags: ['technical_indicator'],
      summary: 'Aroon indicator',
      description:
        'The Aroon Indicator endpoint provides data on the time elapsed since the highest high and lowest low within a specified period, helping users identify the presence and strength of market trends. It returns two values: Aroon Up and Aroon Down, which indicate the trend direction and momentum. This endpoint is useful for traders and analysts looking to assess trend patterns and potential reversals in financial markets.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAroon200ResponseSchema),
  getAroonosc: oc
    .route({
      method: 'GET',
      path: '/aroonosc',
      tags: ['technical_indicator'],
      summary: 'Aroon oscillator',
      description:
        'The Aroon Oscillator endpoint provides the calculated difference between the Aroon Up and Aroon Down indicators for a given financial instrument. It returns a time series of values that help users identify the strength and direction of a trend, as well as potential trend reversals. This data is useful for traders and analysts seeking to evaluate market trends over a specified period.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAroonOsc200ResponseSchema),
  getAtr: oc
    .route({
      method: 'GET',
      path: '/atr',
      tags: ['technical_indicator'],
      summary: 'Average true range',
      description:
        'The Average True Range (ATR) endpoint provides data on market volatility by calculating the average range of price movement over a user-defined period. It returns numerical values representing the ATR for each time interval, allowing users to gauge the degree of price fluctuation in a financial instrument. This data is useful for setting stop-loss levels and determining optimal entry and exit points in trading strategies.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAtr200ResponseSchema),
  getAvg: oc
    .route({
      method: 'GET',
      path: '/avg',
      tags: ['technical_indicator'],
      summary: 'Average',
      description:
        'The Average (AVG) endpoint calculates the arithmetic mean of a specified data series over a chosen time period. It returns a smoothed dataset that helps users identify trends by reducing short-term fluctuations. This endpoint is useful for obtaining a clearer view of data trends, particularly in time series analysis.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAvg200ResponseSchema),
  getAvgprice: oc
    .route({
      method: 'GET',
      path: '/avgprice',
      tags: ['technical_indicator'],
      summary: 'Average price',
      description:
        "The Average Price (AVGPRICE) endpoint calculates and returns the mean value of a security's open, high, low, and close prices. This endpoint provides a straightforward metric to assess the overall price level of a security over a specified period.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesAvgPrice200ResponseSchema),
  getBalanceSheet: oc
    .route({
      method: 'GET',
      path: '/balance_sheet',
      tags: ['fundamentals'],
      summary: 'Balance sheet',
      description:
        "The balance sheet endpoint provides a detailed financial statement for a company, outlining its assets, liabilities, and shareholders' equity. This endpoint returns structured data that includes current and non-current assets, total liabilities, and equity figures, enabling users to assess a company's financial health and stability.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        period: v.optional(PeriodEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '6',
          ),
        ),
      }),
    )
    .output(GetBalanceSheet200ResponseSchema),
  getBalanceSheetConsolidated: oc
    .route({
      method: 'GET',
      path: '/balance_sheet/consolidated',
      tags: ['fundamentals'],
      summary: 'Balance sheet consolidated',
      description:
        "The balance sheet consolidated endpoint provides a detailed overview of a company's raw balance sheet, including a comprehensive summary of its assets, liabilities, and shareholders' equity. This endpoint is useful for retrieving financial data that reflects the overall financial position of a company, allowing users to access critical information about its financial health and structure.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        period: v.optional(PeriodEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '6',
          ),
        ),
      }),
    )
    .output(GetBalanceSheetConsolidated200ResponseSchema),
  postBatch: oc
    .route({
      method: 'POST',
      path: '/batch',
      tags: ['advanced'],
      summary: 'Batches',
      description:
        'The batch request endpoint allows users to request data for multiple financial instruments, time intervals, and data types simultaneously. This endpoint is useful for efficiently gathering diverse financial data in a single operation, reducing the need for multiple individual requests. Errors in specific requests do not affect the processing of others, and each error is reported separately, enabling easy troubleshooting.\n\n### Request body\nOnly JSON `POST` requests are supported.\nThe request content structure consists of key-value items. The key is a unique request ID. The value is requested url.\n\n### Response\nThe response contains key-value data. The key is a unique request ID. The value is returned data.\n\n### API credits\n<ul>\n<li>The number of concurrent requests is limited by your subscription plan.</li>\n<li>Credits are consumed per requested endpoint, with the total usage equal to the sum of individual requests in the batch.</li>\n<li>If the requested data exceeds your available credits, only partial data will be returned asynchronously until your quota is exhausted.</li>\n<li>If one or more requests in the batch contain errors (e.g., invalid symbols or unsupported intervals), it will not affect the successful processing of other requests. Errors are reported individually within the response, allowing you to identify and correct specific issues without impacting the entire batch.</li>\n</ul>',
    })
    .input(v.record(v.string(), AdvancedRequestValueSchema))
    .output(Advanced200ResponseSchema),
  getBbands: oc
    .route({
      method: 'GET',
      path: '/bbands',
      tags: ['technical_indicator'],
      summary: 'Bollinger bands',
      description:
        'The Bollinger Bands (BBANDS) endpoint calculates and returns three key data points: an upper band, a lower band, and a simple moving average (SMA) for a specified financial instrument. These bands are used to assess market volatility by showing how far prices deviate from the SMA. This information helps users identify potential price reversals and determine whether an asset is overbought or oversold.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '20',
          ),
        ),
        sd: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        ma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesBBands200ResponseSchema),
  getBeta: oc
    .route({
      method: 'GET',
      path: '/beta',
      tags: ['technical_indicator'],
      summary: 'Beta indicator',
      description:
        "The Beta Indicator endpoint provides data on a security's sensitivity to market movements by comparing its price changes to a benchmark index. It returns the beta value, which quantifies the systematic risk of the security relative to the market. This information is useful for evaluating how much a security's price is expected to move in relation to market changes.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type_1: v.optional(SeriesTypeEnumSchema),
        series_type_2: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesBeta200ResponseSchema),
  getBonds: oc
    .route({
      method: 'GET',
      path: '/bonds',
      tags: ['reference_data'],
      summary: 'Fixed income',
      description:
        'The fixed income endpoint provides a daily updated list of available bonds. It returns an array containing detailed information about each bond, including identifiers, names, and other relevant attributes.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        show_plan: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(GetBonds200ResponseSchema),
  getBop: oc
    .route({
      method: 'GET',
      path: '/bop',
      tags: ['technical_indicator'],
      summary: 'Balance of power',
      description:
        'The Balance of Power (BOP) endpoint provides data on the buying and selling pressure of a security by analyzing its open, high, low, and close prices. It returns numerical values that help users detect shifts in market sentiment and potential price movements.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesBop200ResponseSchema),
  getCashFlow: oc
    .route({
      method: 'GET',
      path: '/cash_flow',
      tags: ['fundamentals'],
      summary: 'Cash flow',
      description:
        "The cash flow endpoint provides detailed information on a company's cash flow activities, including the net cash and cash equivalents moving in and out of the business. This data includes operating, investing, and financing cash flows, offering a comprehensive view of the company's liquidity and financial health.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        period: v.optional(PeriodEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '6',
          ),
        ),
      }),
    )
    .output(GetCashFlow200ResponseSchema),
  getCashFlowConsolidated: oc
    .route({
      method: 'GET',
      path: '/cash_flow/consolidated',
      tags: ['fundamentals'],
      summary: 'Cash flow consolidated',
      description:
        "The cash flow consolidated endpoint provides raw data on a company's consolidated cash flow, including the net cash and cash equivalents moving in and out of the business. It returns information on operating, investing, and financing activities, helping users track liquidity and financial health over a specified period.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        period: v.optional(PeriodEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '6',
          ),
        ),
      }),
    )
    .output(GetCashFlowConsolidated200ResponseSchema),
  getCci: oc
    .route({
      method: 'GET',
      path: '/cci',
      tags: ['technical_indicator'],
      summary: 'Commodity channel index',
      description:
        'The Commodity Channel Index (CCI) endpoint provides data on the CCI values for a specified security, helping users detect potential price reversals by identifying overbought or oversold conditions. It returns a series of CCI values calculated over a specified time period, allowing users to assess the momentum of a security relative to its average price range.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '20',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesCci200ResponseSchema),
  getCeil: oc
    .route({
      method: 'GET',
      path: '/ceil',
      tags: ['technical_indicator'],
      summary: 'Ceiling',
      description:
        'The Ceiling (CEIL) endpoint rounds each value in the input data series up to the nearest whole number. It returns a series where each original data point is adjusted to its ceiling value, which can be useful for precise calculations or when integrating with other technical indicators that require integer inputs.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesCeil200ResponseSchema),
  getCmo: oc
    .route({
      method: 'GET',
      path: '/cmo',
      tags: ['technical_indicator'],
      summary: 'Chande momentum oscillator',
      description:
        'The Chande Momentum Oscillator (CMO) endpoint provides data on the momentum of a security by calculating the relative strength of recent price movements. It returns a numerical value indicating whether a security is potentially overbought or oversold, assisting users in identifying possible trend reversals.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesCmo200ResponseSchema),
  getCommodities: oc
    .route({
      method: 'GET',
      path: '/commodities',
      tags: ['reference_data'],
      summary: 'Commodities',
      description:
        'The commodities endpoint provides a daily updated list of available commodity pairs, across precious metals, livestock, softs, grains, etc.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        category: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(GetCommodities200ResponseSchema),
  getCoppock: oc
    .route({
      method: 'GET',
      path: '/coppock',
      tags: ['technical_indicator'],
      summary: 'Coppock curve',
      description:
        "The Coppock Curve is a momentum oscillator used to detect potential long-term trend reversals in financial markets. It returns the calculated values of this indicator over a specified period, allowing users to identify when a security's price may be shifting from a downtrend to an uptrend. This endpoint is particularly useful for analyzing securities in bottoming markets.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        wma_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        long_roc_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        short_roc_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '11',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesCoppock200ResponseSchema),
  getCorrel: oc
    .route({
      method: 'GET',
      path: '/correl',
      tags: ['technical_indicator'],
      summary: 'Correlation',
      description:
        'The Correlation (CORREL) endpoint calculates the statistical relationship between two securities over a specified time period, returning a correlation coefficient. This coefficient ranges from -1 to 1, indicating the strength and direction of their linear relationship. A value close to 1 suggests a strong positive correlation, while a value near -1 indicates a strong negative correlation. This data is useful for identifying securities that move together or in opposite directions, aiding in strategies like diversification or pairs trading.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type_1: v.optional(SeriesTypeEnumSchema),
        series_type_2: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesCorrel200ResponseSchema),
  getCountries: oc
    .route({
      method: 'GET',
      path: '/countries',
      tags: ['reference_data'],
      summary: 'Countries',
      description:
        'The countries endpoint provides a comprehensive list of countries, including their ISO codes, official names, capitals, and currencies. This data is essential for applications requiring accurate country information for tasks such as localization, currency conversion, or geographic analysis.',
    })
    .output(GetCountries200ResponseSchema),
  getCrossListings: oc
    .route({
      method: 'GET',
      path: '/cross_listings',
      tags: ['reference_data'],
      summary: 'Cross listings',
      description:
        'The cross_listings endpoint provides a daily updated list of cross-listed symbols for a specified financial instrument. Cross-listed symbols represent the same security available on multiple exchanges. This endpoint is useful for identifying all the exchanges where a particular security is traded, allowing users to access comprehensive trading information across different markets.',
    })
    .input(
      v.object({
        symbol: v.string(),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetCrossListings200ResponseSchema),
  getCrsi: oc
    .route({
      method: 'GET',
      path: '/crsi',
      tags: ['technical_indicator'],
      summary: 'Connors relative strength index',
      description:
        "The Connors Relative Strength Index (CRSI) endpoint provides a detailed analysis of stock momentum by combining three components: the Relative Strength Index, the Rate of Change, and the Up/Down Length. This endpoint returns a numerical value that helps identify potential trend reversals and momentum shifts in a security's price. Ideal for traders seeking to refine entry and exit points, the CRSI offers a nuanced view of market conditions beyond traditional RSI indicators.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        rsi_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '3',
          ),
        ),
        up_down_length: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '2',
          ),
        ),
        percent_rank_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '100',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesCrsi200ResponseSchema),
  getCryptocurrencies: oc
    .route({
      method: 'GET',
      path: '/cryptocurrencies',
      tags: ['reference_data'],
      summary: 'Cryptocurrency pairs',
      description:
        'The cryptocurrencies endpoint provides a daily updated list of all available cryptos. It returns an array containing detailed information about each cryptocurrency, including its symbol, name, and other relevant identifiers. This endpoint is useful for retrieving a comprehensive catalog of cryptocurrencies for applications that require up-to-date market listings or need to display available crypto assets to users.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        exchange: v.optional(v.string()),
        currency_base: v.optional(v.string()),
        currency_quote: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(GetCryptocurrencies200ResponseSchema),
  getCryptocurrencyExchanges: oc
    .route({
      method: 'GET',
      path: '/cryptocurrency_exchanges',
      tags: ['reference_data'],
      summary: 'Cryptocurrency exchanges',
      description:
        'The cryptocurrency exchanges endpoint provides a daily updated list of available cryptocurrency exchanges. It returns an array containing details about each exchange, such as exchange names and identifiers.',
    })
    .input(
      v.object({
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
      }),
    )
    .output(GetCryptocurrencyExchanges200ResponseSchema),
  getCurrencyConversion: oc
    .route({
      method: 'GET',
      path: '/currency_conversion',
      tags: ['currencies'],
      summary: 'Currency conversion',
      description:
        'The currency conversion endpoint provides real-time exchange rates and calculates the converted amount for specified currency pairs, including both forex and cryptocurrencies. This endpoint is useful for obtaining up-to-date conversion values between two currencies, facilitating tasks such as financial reporting, e-commerce transactions, and travel budgeting.',
    })
    .input(
      v.object({
        symbol: v.string(),
        amount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        date: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
        timezone: v.optional(v.string()),
      }),
    )
    .output(GetCurrencyConversion200ResponseSchema),
  getDema: oc
    .route({
      method: 'GET',
      path: '/dema',
      tags: ['technical_indicator'],
      summary: 'Double exponential moving average',
      description:
        'The Double Exponential Moving Average (DEMA) endpoint provides a data series that calculates a moving average with reduced lag by emphasizing recent price data. This endpoint returns time-series data that includes the DEMA values for a specified financial instrument, allowing users to track price trends and identify potential trading opportunities.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesDema200ResponseSchema),
  getDirectHolders: oc
    .route({
      method: 'GET',
      path: '/direct_holders',
      tags: ['regulatory'],
      summary: 'Direct holders',
      description:
        "The direct holders endpoint provides detailed information about the number of shares directly held by individuals or entities as recorded in a company's official share registry. This data is essential for understanding the distribution of stock ownership within a company, helping users identify major shareholders and assess shareholder concentration.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetDirectHolders200ResponseSchema),
  getDiv: oc
    .route({
      method: 'GET',
      path: '/div',
      tags: ['technical_indicator'],
      summary: 'Division',
      description:
        'The Division (DIV) endpoint calculates the result of dividing one data series by another, providing a normalized output. It is commonly used to combine or adjust multiple technical indicators or price data for comparative analysis. This endpoint returns the division results as a time series, allowing users to easily interpret and utilize the normalized data in their financial models or charts.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type_1: v.optional(SeriesTypeEnumSchema),
        series_type_2: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesDiv200ResponseSchema),
  getDividends: oc
    .route({
      method: 'GET',
      path: '/dividends',
      tags: ['fundamentals'],
      summary: 'Dividends',
      description:
        'The dividends endpoint provides historical dividend data for a specified stock, in many cases covering over a decade. It returns information on dividend payouts, including the ex-date, amount, and frequency. This endpoint is ideal for users tracking dividend histories or evaluating the income potential of stocks.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        range: v.optional(RangeEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        adjust: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(GetDividends200ResponseSchema),
  getDividendsCalendar: oc
    .route({
      method: 'GET',
      path: '/dividends_calendar',
      tags: ['fundamentals'],
      summary: 'Dividends calendar',
      description:
        'The dividends calendar endpoint provides a detailed schedule of upcoming and past dividend events for specified date ranges. By using the `start_date` and `end_date` parameters, users can retrieve a list of companies issuing dividends, including the ex-dividend date and dividend amount. This endpoint is ideal for tracking dividend payouts and planning investment strategies based on dividend schedules.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '100',
          ),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
      }),
    )
    .output(v.array(DividendsCalendarItemSchema)),
  getDpo: oc
    .route({
      method: 'GET',
      path: '/dpo',
      tags: ['technical_indicator'],
      summary: 'Detrended price oscillator',
      description:
        'The Detrended Price Oscillator (DPO) endpoint calculates and returns the DPO values for a specified financial instrument over a given time period. This endpoint helps traders by highlighting short-term price cycles and identifying potential overbought or oversold conditions without the influence of long-term trends. The response includes a series of DPO values, which can be used to assess price momentum and cyclical patterns in the market.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        centered: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesDpo200ResponseSchema),
  getDx: oc
    .route({
      method: 'GET',
      path: '/dx',
      tags: ['technical_indicator'],
      summary: 'Directional movement index',
      description:
        'Retrieve the Directional Movement Index (DX) values for a given security to assess the strength of its positive and negative price movements. This endpoint provides a time series of DX values, which are useful for evaluating the momentum and trend direction of the security over a specified period.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesDx200ResponseSchema),
  getEarliestTimestamp: oc
    .route({
      method: 'GET',
      path: '/earliest_timestamp',
      tags: ['reference_data'],
      summary: 'Earliest timestamp',
      description:
        'The earliest_timestamp endpoint provides the earliest available date and time for a specified financial instrument at a given data interval. This endpoint is useful for determining the starting point of historical data availability for various assets, such as stocks or currencies, allowing users to understand the time range covered by the data.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
      }),
    )
    .output(GetEarliestTimestamp200ResponseSchema),
  getEarnings: oc
    .route({
      method: 'GET',
      path: '/earnings',
      tags: ['fundamentals'],
      summary: 'Earnings',
      description:
        "The earnings endpoint provides comprehensive earnings data for a specified company, including both the estimated and actual Earnings Per Share (EPS) figures. This endpoint delivers historical earnings information, allowing users to track a company's financial performance over time.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        period: v.optional(PeriodEarningsEnumSchema),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '2',
          ),
        ),
      }),
    )
    .output(GetEarnings200ResponseSchema),
  getEarningsCalendar: oc
    .route({
      method: 'GET',
      path: '/earnings_calendar',
      tags: ['fundamentals'],
      summary: 'Earnings calendar',
      description:
        'The earnings calendar endpoint provides a schedule of company earnings announcements for a specified date range. By default, it returns earnings data for the current day. Users can customize the date range using the `start_date` and `end_date` parameters to retrieve earnings information for specific periods. This endpoint is useful for tracking upcoming earnings reports and planning around key financial announcements.',
    })
    .input(
      v.object({
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '2',
          ),
        ),
      }),
    )
    .output(GetEarningsCalendar200ResponseSchema),
  getEarningsEstimate: oc
    .route({
      method: 'GET',
      path: '/earnings_estimate',
      tags: ['analysis'],
      summary: 'Earnings estimate',
      description:
        "The earnings estimate endpoint provides access to analysts' projected earnings per share (EPS) for a specific company, covering both upcoming quarterly and annual periods. This data is crucial for users who need to track and compare expected financial performance across different timeframes, aiding in the evaluation of a company's future profitability.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
      }),
    )
    .output(GetEarningsEstimate200ResponseSchema),
  getEdgarFilingsArchive: oc
    .route({
      method: 'GET',
      path: '/edgar_filings/archive',
      tags: ['regulatory'],
      summary: 'EDGAR fillings',
      description:
        "The EDGAR fillings endpoint provides access to a comprehensive collection of financial documents submitted to the SEC, including real-time and historical forms, filings, and exhibits. Users can retrieve detailed information about company disclosures, financial statements, and regulatory submissions, enabling them to access essential compliance and financial data directly from the SEC's EDGAR system.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        form_type: v.optional(v.string()),
        filled_from: v.optional(v.string()),
        filled_to: v.optional(v.string()),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
      }),
    )
    .output(GetEdgarFilingsArchive200ResponseSchema),
  getEma: oc
    .route({
      method: 'GET',
      path: '/ema',
      tags: ['technical_indicator'],
      summary: 'Exponential moving average',
      description:
        'The Exponential Moving Average (EMA) endpoint calculates the EMA for a specified financial instrument over a given time period. It returns a time series of EMA values, which highlight recent price trends by weighting recent data more heavily. This is useful for traders seeking to identify trend directions and potential trade opportunities based on recent price movements.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesEma200ResponseSchema),
  getEod: oc
    .route({
      method: 'GET',
      path: '/eod',
      tags: ['market_data'],
      summary: 'End of day price',
      description:
        'The End of Day (EOD) Prices endpoint provides the closing price and other relevant metadata for a financial instrument at the end of a trading day. This endpoint is useful for retrieving daily historical data for stocks, ETFs, or other securities, allowing users to track performance over time and compare daily market movements.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        date: v.optional(v.string()),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetEod200ResponseSchema),
  getEpsRevisions: oc
    .route({
      method: 'GET',
      path: '/eps_revisions',
      tags: ['analysis'],
      summary: 'EPS revisions',
      description:
        "The EPS revisions endpoint provides updated analyst forecasts for a company's earnings per share (EPS) on both a quarterly and annual basis. It delivers data on how these EPS predictions have changed over the past week and month, allowing users to track recent adjustments in analyst expectations. This endpoint is useful for monitoring shifts in market sentiment regarding a company's financial performance.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
      }),
    )
    .output(GetEpsRevisions200ResponseSchema),
  getEpsTrend: oc
    .route({
      method: 'GET',
      path: '/eps_trend',
      tags: ['analysis'],
      summary: 'EPS trend',
      description:
        "The EPS trend endpoint provides detailed historical data on Earnings Per Share (EPS) trends over specified periods. It returns a comprehensive breakdown of estimated EPS changes, allowing users to track and analyze the progression of a company's earnings performance over time. This endpoint is ideal for users seeking to understand historical EPS fluctuations and assess financial growth patterns.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
      }),
    )
    .output(GetEpsTrend200ResponseSchema),
  getEtfs: oc
    .route({
      method: 'GET',
      path: '/etfs',
      tags: ['reference_data'],
      summary: 'ETFs',
      description:
        'The ETFs endpoint provides a daily updated list of all available Exchange-Traded Funds. It returns an array containing detailed information about each ETF, including its symbol, name, and other relevant identifiers. This endpoint is useful for retrieving a comprehensive catalog of ETFs for portfolio management, investment tracking, or financial analysis.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        show_plan: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_delisted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(GetEtf200ResponseSchema),
  getEtfsFamily: oc
    .route({
      method: 'GET',
      path: '/etfs/family',
      tags: ['etfs'],
      summary: 'ETFs families',
      description:
        'Retrieve a comprehensive list of exchange-traded fund (ETF) families, providing users with detailed information on various ETF groups available in the market. This endpoint is ideal for users looking to explore different ETF categories, compare offerings, or integrate ETF family data into their financial applications.',
    })
    .input(v.object({ country: v.optional(v.string()), fund_family: v.optional(v.string()) }))
    .output(GetETFsFamily200ResponseSchema),
  getEtfsList: oc
    .route({
      method: 'GET',
      path: '/etfs/list',
      tags: ['etfs'],
      summary: 'ETFs directory',
      description:
        'The ETFs directory endpoint provides a daily updated list of exchange-traded funds, sorted by total assets in descending order. This endpoint is useful for retrieving comprehensive ETF data, including fund names and asset values, to assist users in quickly identifying the ETFs available.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        country: v.optional(v.string()),
        fund_family: v.optional(v.string()),
        fund_type: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '50',
          ),
        ),
      }),
    )
    .output(GetETFsList200ResponseSchema),
  getEtfsType: oc
    .route({
      method: 'GET',
      path: '/etfs/type',
      tags: ['etfs'],
      summary: 'ETFs types',
      description:
        'The ETFs Types endpoint provides a concise list of ETF categories by market (e.g., Singapore, United States), including types like "Equity Precious Metals" and "Large Blend." It supports targeted investment research and portfolio diversification.',
    })
    .input(v.object({ country: v.optional(v.string()), fund_type: v.optional(v.string()) }))
    .output(GetETFsType200ResponseSchema),
  getEtfsWorld: oc
    .route({
      method: 'GET',
      path: '/etfs/world',
      tags: ['etfs'],
      summary: 'ETF full data',
      description:
        'The ETF full data endpoint provides detailed information about global Exchange-Traded Funds. It returns comprehensive data, including a summary, performance metrics, risk assessment, and composition details. This endpoint is ideal for users seeking an in-depth analysis of worldwide ETFs, enabling them to access key financial metrics and portfolio breakdowns.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetETFsWorld200ResponseSchema),
  getEtfsWorldComposition: oc
    .route({
      method: 'GET',
      path: '/etfs/world/composition',
      tags: ['etfs'],
      summary: 'Composition',
      description:
        'The ETFs composition endpoint provides detailed information about the composition of global Exchange-Traded Funds. It returns data on the sectors included in the ETF, specific holding details, and the weighted exposure of each component. This endpoint is useful for users who need to understand the specific makeup and sector distribution of an ETF portfolio.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetETFsWorldComposition200ResponseSchema),
  getEtfsWorldPerformance: oc
    .route({
      method: 'GET',
      path: '/etfs/world/performance',
      tags: ['etfs'],
      summary: 'Performance',
      description:
        'The ETFs performance endpoint provides comprehensive performance data for exchange-traded funds globally. It returns detailed metrics such as trailing returns and annual returns, enabling users to evaluate the historical performance of various ETFs. This endpoint is ideal for users looking to compare ETF performance over different time periods and assess their investment potential.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetETFsWorldPerformance200ResponseSchema),
  getEtfsWorldRisk: oc
    .route({
      method: 'GET',
      path: '/etfs/world/risk',
      tags: ['etfs'],
      summary: 'Risk',
      description:
        'The ETFs risk endpoint provides essential risk metrics for global Exchange Traded Funds. It returns data such as volatility, beta, and other risk-related indicators, enabling users to assess the potential risk associated with investing in various ETFs worldwide.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetETFsWorldRisk200ResponseSchema),
  getEtfsWorldSummary: oc
    .route({
      method: 'GET',
      path: '/etfs/world/summary',
      tags: ['etfs'],
      summary: 'Summary',
      description:
        'The ETFs summary endpoint provides a concise overview of global Exchange-Traded Funds. It returns key data points such as ETF names, symbols, and current market values, enabling users to quickly assess the performance and status of various international ETFs. This summary is ideal for users who need a snapshot of the global ETF landscape without delving into detailed analysis.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetETFsWorldSummary200ResponseSchema),
  getExchangeRate: oc
    .route({
      method: 'GET',
      path: '/exchange_rate',
      tags: ['currencies'],
      summary: 'Exchange rate',
      description:
        'The exchange rate endpoint provides real-time exchange rates for specified currency pairs, including both forex and cryptocurrency. It returns the current exchange rate value between two currencies, allowing users to quickly access up-to-date conversion rates for financial transactions or market analysis.',
    })
    .input(
      v.object({
        symbol: v.string(),
        date: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
        timezone: v.optional(v.string()),
      }),
    )
    .output(GetExchangeRate200ResponseSchema),
  getExchangeSchedule: oc
    .route({
      method: 'GET',
      path: '/exchange_schedule',
      tags: ['reference_data'],
      summary: 'Exchanges schedule',
      description:
        'The exchanges schedule endpoint provides detailed information about various stock exchanges, including their trading hours and operational days. This data is essential for users who need to know when specific exchanges are open for trading, allowing them to plan their activities around the availability of these markets.',
    })
    .input(
      v.object({
        mic_name: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        date: v.optional(v.string()),
      }),
    )
    .output(GetExchangeSchedule200ResponseSchema),
  getExchanges: oc
    .route({
      method: 'GET',
      path: '/exchanges',
      tags: ['reference_data'],
      summary: 'Exchanges',
      description:
        'The exchanges endpoint provides a comprehensive list of all available equity exchanges. It returns an array containing detailed information about each exchange, such as exchange code, name, country, and timezone. This data is updated daily.',
    })
    .input(
      v.object({
        type: v.optional(TypeEnumSchema),
        name: v.optional(v.string()),
        code: v.optional(v.string()),
        country: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        show_plan: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetExchanges200ResponseSchema),
  getExp: oc
    .route({
      method: 'GET',
      path: '/exp',
      tags: ['technical_indicator'],
      summary: 'Exponential',
      description:
        'The Exponential (EXP) Indicator endpoint computes the exponential value of a specified input, providing a numerical result that is commonly applied in complex mathematical and financial computations.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesExp200ResponseSchema),
  getFloor: oc
    .route({
      method: 'GET',
      path: '/floor',
      tags: ['technical_indicator'],
      summary: 'Floor',
      description:
        'The Floor (FLOOR) endpoint processes numerical input data by rounding each value down to the nearest integer. It returns a series of adjusted data points that can be used for further calculations or combined with other datasets. This endpoint is useful for users needing to simplify data by removing decimal precision, aiding in scenarios where integer values are required.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesFloor200ResponseSchema),
  getForexPairs: oc
    .route({
      method: 'GET',
      path: '/forex_pairs',
      tags: ['reference_data'],
      summary: 'Forex pairs',
      description:
        'The forex pairs endpoint provides a comprehensive list of all available foreign exchange currency pairs. It returns an array of forex pairs, which is updated daily.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        currency_base: v.optional(v.string()),
        currency_quote: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(GetForexPairs200ResponseSchema),
  getFundHolders: oc
    .route({
      method: 'GET',
      path: '/fund_holders',
      tags: ['regulatory'],
      summary: 'Fund holders',
      description:
        "The fund holders endpoint provides detailed information about the proportion of a company's stock that is owned by mutual fund holders. It returns data on the number of shares held, the percentage of total shares outstanding, and the names of the mutual funds involved. This endpoint is useful for users looking to understand mutual fund investment in a specific company.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetFundHolders200ResponseSchema),
  getFunds: oc
    .route({
      method: 'GET',
      path: '/funds',
      tags: ['reference_data'],
      summary: 'Funds',
      description:
        'The funds endpoint provides a daily updated list of available investment funds. It returns an array containing detailed information about each fund, including identifiers, names, and other relevant attributes.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        show_plan: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(GetFunds200ResponseSchema),
  getGrowthEstimates: oc
    .route({
      method: 'GET',
      path: '/growth_estimates',
      tags: ['analysis'],
      summary: 'Growth estimates',
      description:
        'Consensus analyst estimates of EPS growth (adjusted, diluted) for the current and next quarter, current and next year, and the next 5 years, plus actual growth over the past 5 years.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
      }),
    )
    .output(GetGrowthEstimates200ResponseSchema),
  getHeikinashicandles: oc
    .route({
      method: 'GET',
      path: '/heikinashicandles',
      tags: ['technical_indicator'],
      summary: 'Heikinashi candles',
      description:
        'The heikinashi candles endpoint provides smoothed candlestick data by averaging price information to reduce market noise. It returns a series of Heikin Ashi candles, which include open, high, low, and close values, making it easier to identify trends and potential reversals in asset prices. This endpoint is useful for traders and analysts seeking a clearer view of market trends without the volatility present in traditional candlestick charts.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesHeikinashiCandles200ResponseSchema),
  getHlc3: oc
    .route({
      method: 'GET',
      path: '/hlc3',
      tags: ['technical_indicator'],
      summary: 'High, low, close average',
      description:
        "The High, Low, Close Average (HLC3) endpoint calculates and returns the average of a security's high, low, and close prices for a specified period. This endpoint provides a straightforward metric to assess price trends, helping users quickly identify the average price level of a security over time.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesHlc3200ResponseSchema),
  getHtDcperiod: oc
    .route({
      method: 'GET',
      path: '/ht_dcperiod',
      tags: ['technical_indicator'],
      summary: 'Hilbert transform dominant cycle period',
      description:
        "The Hilbert Transform Dominant Cycle Period (HT_DCPERIOD) endpoint calculates the dominant cycle length of a financial instrument's price data. It returns a numerical value representing the cycle period, which traders can use to identify prevailing market cycles and adjust their trading strategies accordingly.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesHtDcPeriod200ResponseSchema),
  getHtDcphase: oc
    .route({
      method: 'GET',
      path: '/ht_dcphase',
      tags: ['technical_indicator'],
      summary: 'Hilbert transform dominant cycle phase',
      description:
        'The Hilbert Transform Dominant Cycle Phase (HT_DCPHASE) endpoint provides the current phase of the dominant market cycle for a given financial instrument. It returns numerical data indicating the phase angle, which can be used by traders to identify potential market entry and exit points based on cyclical patterns.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesHtDcPhase200ResponseSchema),
  getHtPhasor: oc
    .route({
      method: 'GET',
      path: '/ht_phasor',
      tags: ['technical_indicator'],
      summary: 'Hilbert transform phasor components',
      description:
        'The Hilbert Transform Phasor Components (HT_PHASOR) endpoint analyzes a price series to return two key components: in-phase and quadrature. These components help identify cyclical patterns and the direction of trends in the data. Use this endpoint to gain precise insights into the timing and strength of market cycles, enhancing your ability to track and predict price movements.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesHtPhasor200ResponseSchema),
  getHtSine: oc
    .route({
      method: 'GET',
      path: '/ht_sine',
      tags: ['technical_indicator'],
      summary: 'Hilbert transform sine wave',
      description:
        'The Hilbert Transform Sine Wave (HT_SINE) endpoint provides sine and cosine wave components derived from the dominant market cycle. This data helps traders pinpoint potential market turning points and assess trend directions by analyzing cyclical patterns.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesHtSine200ResponseSchema),
  getHtTrendline: oc
    .route({
      method: 'GET',
      path: '/ht_trendline',
      tags: ['technical_indicator'],
      summary: 'Hilbert transform instantaneous trendline',
      description:
        'The Hilbert Transform Instantaneous Trendline (HT_TRENDLINE) endpoint provides a smoothed moving average that aligns with the dominant market cycle. It returns data points that help traders identify current market trends and determine potential entry or exit points in trading.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesHtTrendline200ResponseSchema),
  getHtTrendmode: oc
    .route({
      method: 'GET',
      path: '/ht_trendmode',
      tags: ['technical_indicator'],
      summary: 'Hilbert transform trend vs cycle mode',
      description:
        'The Hilbert Transform Trend vs Cycle Mode (HT_TRENDMODE) endpoint identifies whether a market is in a trending or cyclical phase. It returns data indicating the current market phase, allowing users to adjust their trading strategies based on the prevailing conditions.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesHtTrendMode200ResponseSchema),
  getIchimoku: oc
    .route({
      method: 'GET',
      path: '/ichimoku',
      tags: ['technical_indicator'],
      summary: 'Ichimoku cloud',
      description:
        'The Ichimoku Cloud endpoint provides data on the Ichimoku Kinko Hyo indicator, offering insights into trend direction, support and resistance levels, and potential entry and exit points. It returns key components such as the Tenkan-sen, Kijun-sen, Senkou Span A, Senkou Span B, and Chikou Span. This data helps users evaluate market trends and identify strategic trading opportunities.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        conversion_line_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        base_line_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '26',
          ),
        ),
        leading_span_b_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '52',
          ),
        ),
        lagging_span_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '26',
          ),
        ),
        include_ahead_span_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesIchimoku200ResponseSchema),
  getIncomeStatement: oc
    .route({
      method: 'GET',
      path: '/income_statement',
      tags: ['fundamentals'],
      summary: 'Income statement',
      description:
        "The income statement endpoint provides detailed financial data on a company's income statement, including revenues, expenses, and net income for specified periods, either annually or quarterly. This endpoint is essential for retrieving comprehensive financial performance metrics of a company, allowing users to access historical and current financial results.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        period: v.optional(PeriodEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '6',
          ),
        ),
      }),
    )
    .output(GetIncomeStatement200ResponseSchema),
  getIncomeStatementConsolidated: oc
    .route({
      method: 'GET',
      path: '/income_statement/consolidated',
      tags: ['fundamentals'],
      summary: 'Income statement consolidated',
      description:
        "The income statement consolidated endpoint provides a company's raw income statement, detailing revenue, expenses, and net income for specified periods, either annually or quarterly. This data is essential for evaluating a company's financial performance over time, allowing users to access comprehensive financial results in a structured format.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        period: v.optional(PeriodEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '6',
          ),
        ),
      }),
    )
    .output(GetIncomeStatementConsolidated200ResponseSchema),
  getInsiderTransactions: oc
    .route({
      method: 'GET',
      path: '/insider_transactions',
      tags: ['regulatory'],
      summary: 'Insider transaction',
      description:
        "The insider transaction endpoint provides detailed data on trades executed by company insiders, such as executives and directors. It returns information including the insider's name, their role, the transaction type, the number of shares, the transaction date, and the price per share. This endpoint is useful for tracking insider activity and understanding potential insider sentiment towards a company's stock.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetInsiderTransactions200ResponseSchema),
  getInstitutionalHolders: oc
    .route({
      method: 'GET',
      path: '/institutional_holders',
      tags: ['regulatory'],
      summary: 'Institutional holders',
      description:
        "The institutional holders endpoint provides detailed information on the percentage and amount of a company's stock owned by institutional investors, such as pension funds, insurance companies, and investment firms. This data is essential for understanding the influence and involvement of large entities in a company's ownership structure.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetInstitutionalHolders200ResponseSchema),
  getInstrumentType: oc
    .route({
      method: 'GET',
      path: '/instrument_type',
      tags: ['reference_data'],
      summary: 'Instrument type',
      description:
        'The instrument type endpoint lists all available financial instrument types, such as stocks, ETFs, and cryptos. This information is essential for users to identify and categorize different financial instruments when accessing or analyzing market data.',
    })
    .output(GetInstrumentType200ResponseSchema),
  getIntervals: oc
    .route({
      method: 'GET',
      path: '/intervals',
      tags: ['reference_data'],
      summary: 'Intervals List',
      description:
        'The intervals endpoint provides a list of supported time intervals that can be used for querying financial data.',
    })
    .output(GetIntervals200ResponseSchema),
  getIpoCalendar: oc
    .route({
      method: 'GET',
      path: '/ipo_calendar',
      tags: ['fundamentals'],
      summary: 'IPO calendar',
      description:
        'The IPO Calendar endpoint provides detailed information on initial public offerings (IPOs), including those that have occurred in the past, are happening today, or are scheduled for the future. Users can access data such as company names, IPO dates, and offering details, allowing them to track and monitor IPO activity efficiently.',
    })
    .input(
      v.object({
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    )
    .output(v.record(v.string(), v.array(GetIpoCalendar200ResponseValueInnerSchema))),
  getKama: oc
    .route({
      method: 'GET',
      path: '/kama',
      tags: ['technical_indicator'],
      summary: 'Kaufman adaptive moving average',
      description:
        'The Kaufman Adaptive Moving Average (KAMA) endpoint calculates the KAMA for a specified financial instrument, returning a time series of values that reflect the average price adjusted for market volatility. This endpoint helps users identify trends by smoothing out price fluctuations while remaining sensitive to significant price movements.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesKama200ResponseSchema),
  getKeltner: oc
    .route({
      method: 'GET',
      path: '/keltner',
      tags: ['technical_indicator'],
      summary: 'Keltner channel',
      description:
        "The Keltner Channel endpoint provides data for a volatility-based technical indicator that combines the Exponential Moving Average (EMA) and the Average True Range (ATR) to form a channel around a security's price. This endpoint returns the upper, middle, and lower bands of the channel, which can be used to identify potential overbought or oversold conditions, assess trend direction, and detect possible price breakouts.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '20',
          ),
        ),
        atr_time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        multiplier: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '2',
          ),
        ),
        series_type: v.optional(SeriesTypeEnumSchema),
        ma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesKeltner200ResponseSchema),
  getKeyExecutives: oc
    .route({
      method: 'GET',
      path: '/key_executives',
      tags: ['fundamentals'],
      summary: 'Key executives',
      description:
        "The key executives endpoint provides detailed information about a company's key executives identified by a specific stock symbol. It returns data such as names, titles, and roles of the executives, which can be useful for understanding the leadership structure of the company.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetKeyExecutives200ResponseSchema),
  getKst: oc
    .route({
      method: 'GET',
      path: '/kst',
      tags: ['technical_indicator'],
      summary: 'Know sure thing',
      description:
        'The Know Sure Thing (KST) endpoint provides a momentum oscillator that combines four smoothed rates of change into a single trend-following indicator. This endpoint returns data that helps users identify potential trend reversals, as well as overbought or oversold conditions in the market.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        roc_period_1: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        roc_period_2: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '15',
          ),
        ),
        roc_period_3: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '20',
          ),
        ),
        roc_period_4: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        sma_period_1: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        sma_period_2: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        sma_period_3: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        sma_period_4: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '15',
          ),
        ),
        signal_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesKst200ResponseSchema),
  getLastChangeEndpoint: oc
    .route({
      method: 'GET',
      path: '/last_change/{endpoint}',
      tags: ['fundamentals'],
      summary: 'Last changes',
      description:
        'The last change endpoint provides the most recent updates to fundamental data for a specified dataset. It returns a timestamp indicating when the data was last modified, allowing users to efficiently manage API requests by only fetching new data when changes occur. This helps optimize data retrieval and reduce unnecessary API credit usage.',
    })
    .input(
      v.object({
        endpoint: EndpointEnumSchema,
        start_date: v.optional(v.string()),
        symbol: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
      }),
    )
    .output(GetLastChanges200ResponseSchema),
  getLinearreg: oc
    .route({
      method: 'GET',
      path: '/linearreg',
      tags: ['technical_indicator'],
      summary: 'Linear regression',
      description:
        'The Linear Regression endpoint (LINEARREG) calculates the best-fit straight line through a series of financial data points. It returns the slope and intercept values of this line, allowing users to determine the overall direction of a market trend and identify potential support or resistance levels.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesLinearReg200ResponseSchema),
  getLinearregangle: oc
    .route({
      method: 'GET',
      path: '/linearregangle',
      tags: ['technical_indicator'],
      summary: 'Linear regression angle',
      description:
        'The Linear Regression Angle endpoint (LINEARREGANGLE) calculates the angle of the linear regression line for a given time series of stock prices. It returns the slope of the trend line, expressed in degrees, which helps users identify the direction and steepness of a trend over a specified period. This data is useful for detecting upward or downward trends in asset prices.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesLinearRegAngle200ResponseSchema),
  getLinearregintercept: oc
    .route({
      method: 'GET',
      path: '/linearregintercept',
      tags: ['technical_indicator'],
      summary: 'Linear regression intercept',
      description:
        'The Linear Regression Intercept endpoint (LINEARREGINTERCEPT) calculates the y-intercept of a linear regression line for a given dataset. It returns the value where the regression line crosses the y-axis, providing a numerical reference point for understanding the starting position of a trend over a specified period. This can be useful for users needing to establish baseline values in their data analysis.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesLinearRegIntercept200ResponseSchema),
  getLinearregslope: oc
    .route({
      method: 'GET',
      path: '/linearregslope',
      tags: ['technical_indicator'],
      summary: 'Linear regression slope',
      description:
        'The Linear Regression Slope endpoint (LINEARREGSLOPE) calculates the slope of a linear regression line for a given dataset, reflecting the rate of change in the data trend over a specified period. It returns a numerical value representing this slope, which can be used to assess the direction and strength of the trend in the dataset.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesLinearRegSlope200ResponseSchema),
  getLn: oc
    .route({
      method: 'GET',
      path: '/ln',
      tags: ['technical_indicator'],
      summary: 'Natural logarithm',
      description:
        'The Natural Logarithm (LN) endpoint computes the natural logarithm of a specified input value, returning a numerical result. This endpoint is useful for users needing to perform logarithmic transformations on data, which can be applied in various financial calculations and advanced mathematical analyses.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesLn200ResponseSchema),
  getLog10: oc
    .route({
      method: 'GET',
      path: '/log10',
      tags: ['technical_indicator'],
      summary: 'Base-10 logarithm',
      description:
        'The Base-10 Logarithm (LOG10) endpoint computes the base-10 logarithm of a specified input value. It returns a numerical result that represents the power to which the number 10 must be raised to obtain the input value. This endpoint is useful for transforming data into a logarithmic scale, which can simplify the analysis of exponential growth patterns or compress large ranges of data in financial calculations.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesLog10200ResponseSchema),
  getLogo: oc
    .route({
      method: 'GET',
      path: '/logo',
      tags: ['fundamentals'],
      summary: 'Logo',
      description:
        'The logo endpoint provides the official logo image for a specified company, cryptocurrency, or forex pair. This endpoint is useful for integrating visual branding elements into financial applications, websites, or reports, ensuring that users can easily identify and associate the correct logo with the respective financial asset.',
    })
    .input(
      v.object({
        symbol: v.string(),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetLogo200ResponseSchema),
  getMa: oc
    .route({
      method: 'GET',
      path: '/ma',
      tags: ['technical_indicator'],
      summary: 'Moving average',
      description:
        'The Moving Average (MA) endpoint provides the average price of a security over a specified time frame, offering a smoothed representation of price data. This endpoint returns the calculated moving average values, which can assist users in identifying price trends and potential support or resistance levels in the market.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        ma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMa200ResponseSchema),
  getMacd: oc
    .route({
      method: 'GET',
      path: '/macd',
      tags: ['technical_indicator'],
      summary: 'Moving average convergence divergence',
      description:
        'This endpoint calculates the Moving Average Convergence Divergence (MACD) for a specified financial instrument. It returns the MACD line, signal line, and histogram values, which help users identify potential trend reversals and trading opportunities by analyzing the relationship between two moving averages.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        fast_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '12',
          ),
        ),
        slow_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '26',
          ),
        ),
        signal_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMacd200ResponseSchema),
  getMacdSlope: oc
    .route({
      method: 'GET',
      path: '/macd_slope',
      tags: ['technical_indicator'],
      summary: 'Moving average convergence divergence slope',
      description:
        "The Moving Average Convergence Divergence (MACD) Slope endpoint provides the rate of change of the MACD line for a given security. It returns data on how quickly the MACD line is rising or falling, offering insights into the momentum shifts in the security's price. This information is useful for traders looking to gauge the speed of price movements and potential trend reversals.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        fast_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '12',
          ),
        ),
        slow_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '26',
          ),
        ),
        signal_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMacdSlope200ResponseSchema),
  getMacdext: oc
    .route({
      method: 'GET',
      path: '/macdext',
      tags: ['technical_indicator'],
      summary: 'Moving average convergence divergence extension',
      description:
        "The Moving Average Convergence Divergence Extension (MACDEXT) endpoint provides a customizable version of the MACD indicator, allowing users to specify different moving average types and parameters. It returns data that includes the MACD line, signal line, and histogram values, tailored to the user's chosen settings. This endpoint is useful for traders who require flexibility in analyzing price trends and momentum by adjusting the calculation methods to fit their specific trading strategies.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        fast_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '12',
          ),
        ),
        fast_ma_type: v.optional(MaTypeEnumSchema),
        slow_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '26',
          ),
        ),
        slow_ma_type: v.optional(MaTypeEnumSchema),
        signal_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        signal_ma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMacdExt200ResponseSchema),
  getMama: oc
    .route({
      method: 'GET',
      path: '/mama',
      tags: ['technical_indicator'],
      summary: 'MESA adaptive moving average',
      description:
        'The MESA Adaptive Moving Average (MAMA) endpoint calculates a moving average that adjusts to the dominant market cycle, offering a balance between quick response to price changes and noise reduction. It returns data that includes the adaptive moving average values, which can be used to identify trends and potential reversal points.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        fast_limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.5',
            ),
            v.metadata({ default: 0.5 }),
          ),
        ),
        slow_limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.05',
            ),
            v.metadata({ default: 0.05 }),
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMama200ResponseSchema),
  getMarketCap: oc
    .route({
      method: 'GET',
      path: '/market_cap',
      tags: ['fundamentals'],
      summary: 'Market capitalization',
      description:
        "The Market Capitalization History endpoint provides historical data on a company's market capitalization over a specified time period. It returns a time series of market cap values, allowing users to track changes in a company's market value.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
      }),
    )
    .output(GetMarketCap200ResponseSchema),
  getMarketMoversMarket: oc
    .route({
      method: 'GET',
      path: '/market_movers/{market}',
      tags: ['market_data'],
      summary: 'Market movers',
      description:
        "The market movers endpoint provides a ranked list of the top-gaining and losing assets for the current trading day. It returns detailed data on the highest percentage price increases and decreases since the previous day's close. This endpoint supports international equities, forex, and cryptocurrencies, enabling users to quickly identify significant market movements across various asset classes.",
    })
    .input(
      v.object({
        market: MarketEnumSchema,
        direction: v.optional(DirectionEnumSchema),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(50n),
            ),
            '30',
          ),
        ),
        country: v.optional(v.optional(v.string(), 'USA')),
        price_greater_than: v.optional(v.string()),
        dp: v.optional(v.optional(v.string(), '5')),
      }),
    )
    .output(MarketMoversResponseBodySchema),
  getMarketState: oc
    .route({
      method: 'GET',
      path: '/market_state',
      tags: ['reference_data'],
      summary: 'Market state',
      description:
        'The market state endpoint provides real-time information on the operational status of all available stock exchanges. It returns data on whether each exchange is currently open or closed, along with the time remaining until the next opening or closing. This endpoint is useful for users who need to monitor exchange hours and plan their trading activities accordingly.',
    })
    .input(
      v.object({
        exchange: v.optional(v.string()),
        code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(v.array(MarketStateResponseItemSchema)),
  getMax: oc
    .route({
      method: 'GET',
      path: '/max',
      tags: ['technical_indicator'],
      summary: 'Maximum',
      description:
        'The Maximum (MAX) endpoint calculates and returns the highest value within a specified data series over a given period. This endpoint is useful for identifying potential resistance levels or detecting extreme price movements in financial data.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMax200ResponseSchema),
  getMaxindex: oc
    .route({
      method: 'GET',
      path: '/maxindex',
      tags: ['technical_indicator'],
      summary: 'Maximum Index',
      description:
        'The Maximum Index (MAXINDEX) endpoint identifies the position of the highest value within a specified data series over a given time frame. It returns the index where the peak value occurs, allowing users to pinpoint when the maximum price or value was reached in the series. This is useful for tracking the timing of significant peaks in financial data.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMaxIndex200ResponseSchema),
  getMcginleyDynamic: oc
    .route({
      method: 'GET',
      path: '/mcginley_dynamic',
      tags: ['technical_indicator'],
      summary: 'McGinley dynamic indicator',
      description:
        'This endpoint calculates the McGinley Dynamic (MCGINLEY_DYNAMIC) indicator, which provides a refined moving average that adapts to market volatility. This endpoint returns data that reflects smoother price trends and identifies potential support or resistance levels more accurately than traditional moving averages. It is useful for users seeking to track price movements with reduced lag and enhanced responsiveness to market changes.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMcGinleyDynamic200ResponseSchema),
  getMedprice: oc
    .route({
      method: 'GET',
      path: '/medprice',
      tags: ['technical_indicator'],
      summary: 'Median price',
      description:
        'The Median Price (MEDPRICE) endpoint calculates and returns the average of the high and low prices of a security for a specified period. This endpoint provides a simplified view of price movements, helping users quickly assess price trends by focusing on the midpoint of price action.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMedPrice200ResponseSchema),
  getMfi: oc
    .route({
      method: 'GET',
      path: '/mfi',
      tags: ['technical_indicator'],
      summary: 'Money flow index',
      description:
        'The Money Flow Index (MFI) endpoint provides a volume-weighted momentum oscillator that quantifies buying and selling pressure by analyzing positive and negative money flow. It returns data indicating potential overbought or oversold conditions in a financial asset, aiding users in understanding market trends and price movements.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMfi200ResponseSchema),
  getMidpoint: oc
    .route({
      method: 'GET',
      path: '/midpoint',
      tags: ['technical_indicator'],
      summary: 'Midpoint',
      description:
        'The Midpoint (MIDPOINT) endpoint calculates the average value between the highest and lowest prices of a financial instrument over a specified period. It returns a time series of midpoint values, which can help users identify price trends and smooth out short-term fluctuations in the data.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMidPoint200ResponseSchema),
  getMidprice: oc
    .route({
      method: 'GET',
      path: '/midprice',
      tags: ['technical_indicator'],
      summary: 'Midprice',
      description:
        "The Midprice (MIDPRICE) endpoint calculates and returns the average of a financial instrument's highest and lowest prices over a specified time period. This data provides a smoothed representation of price movements, helping users identify potential support or resistance levels in the market.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMidPrice200ResponseSchema),
  getMin: oc
    .route({
      method: 'GET',
      path: '/min',
      tags: ['technical_indicator'],
      summary: 'Minimum',
      description:
        'The Minimum (MIN) Indicator endpoint provides the lowest value of a specified data series over a chosen time period. This endpoint is useful for identifying potential support levels or detecting extreme price movements in financial data.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMin200ResponseSchema),
  getMinindex: oc
    .route({
      method: 'GET',
      path: '/minindex',
      tags: ['technical_indicator'],
      summary: 'Minimum index',
      description:
        'The Minimum Index (MININDEX) endpoint identifies the position of the lowest value within a specified data series over a given time frame. It returns the index number corresponding to the earliest occurrence of this minimum value. This is useful for pinpointing when the lowest price or value occurred in a dataset, aiding in time-based analysis of data trends.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMinIndex200ResponseSchema),
  getMinmax: oc
    .route({
      method: 'GET',
      path: '/minmax',
      tags: ['technical_indicator'],
      summary: 'Minimum and maximum',
      description:
        'The Minimum and Maximum (MINMAX) endpoint identifies the lowest and highest values within a specified time frame for a given data series. It returns these extreme values, which can be used to detect potential support and resistance levels or significant price fluctuations in the data.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMinMax200ResponseSchema),
  getMinmaxindex: oc
    .route({
      method: 'GET',
      path: '/minmaxindex',
      tags: ['technical_indicator'],
      summary: 'Minimum and maximum index',
      description:
        'The Minimum and Maximum Index (MINMAXINDEX) endpoint identifies the positions of the lowest and highest values within a specified data series period. It returns indices that indicate when these extreme values occur, allowing users to pinpoint significant price changes over time.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMinMaxIndex200ResponseSchema),
  getMinusDi: oc
    .route({
      method: 'GET',
      path: '/minus_di',
      tags: ['technical_indicator'],
      summary: 'Minus directional indicator',
      description:
        "The Minus Directional Indicator (MINUS_DI) endpoint calculates and returns the strength of a security's downward price movement over a specified period. This data is useful for traders and analysts looking to identify bearish trends and assess the intensity of price declines in financial markets.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMinusDI200ResponseSchema),
  getMinusDm: oc
    .route({
      method: 'GET',
      path: '/minus_dm',
      tags: ['technical_indicator'],
      summary: 'Minus directional movement',
      description:
        'The Minus Directional Movement endpoint (MINUS_DM) calculates the downward price movement of a security over a specified period. It returns a series of values indicating the strength of downward trends, useful for traders to identify potential selling opportunities or confirm bearish market conditions.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMinusDM200ResponseSchema),
  getMom: oc
    .route({
      method: 'GET',
      path: '/mom',
      tags: ['technical_indicator'],
      summary: 'Momentum',
      description:
        "The Momentum (MOM) endpoint provides data on the rate of change in a security's price over a user-defined period. It returns a series of numerical values indicating the speed and direction of the price movement, which can help users detect emerging trends or potential reversals in the market.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMom200ResponseSchema),
  getMoneyMarketFundsList: oc
    .route({
      method: 'GET',
      path: '/money_market_funds/list',
      tags: ['money_market_funds'],
      summary: 'MMFs directory',
      description:
        'The money market funds directory endpoint provides a list of money market funds, sorted in descending order by their total fund size. This endpoint is useful for retrieving an organized overview of available money market funds.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        format: v.optional(FormatMoneyMarketFundsListEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '100',
          ),
        ),
      }),
    )
    .output(GetMoneyMarketFundsList200ResponseSchema),
  getMoneyMarketFundsWorld: oc
    .route({
      method: 'GET',
      path: '/money_market_funds/world',
      tags: ['money_market_funds'],
      summary: 'MMF full data',
      description:
        'The money market fund full data endpoint provides detailed information about a global money market fund. It returns a comprehensive snapshot of the fund, including its identity, screener metrics (fund size, liquidity, weighted average maturity), yields, key facts, risk indicator, and key risks. This endpoint is essential for users seeking in-depth insights into a specific money market fund.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMoneyMarketFundsWorld200ResponseSchema),
  getMult: oc
    .route({
      method: 'GET',
      path: '/mult',
      tags: ['technical_indicator'],
      summary: 'Multiplication',
      description:
        'The Multiplication (MULT) endpoint calculates the product of two input data series, returning a new data series that represents the element-wise multiplication of the inputs. This is useful for combining or adjusting technical indicators or price data to create custom metrics or to normalize values across different scales.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type_1: v.optional(SeriesTypeEnumSchema),
        series_type_2: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesMult200ResponseSchema),
  getMutualFundsFamily: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/family',
      tags: ['mutual_funds'],
      summary: 'MFs families',
      description:
        'The mutual funds family endpoint provides a comprehensive list of MF families, which are groups of mutual funds managed by the same investment company. This data is useful for users looking to explore or compare different fund families, understand the range of investment options offered by each, and identify potential investment opportunities within specific fund families.',
    })
    .input(v.object({ fund_family: v.optional(v.string()), country: v.optional(v.string()) }))
    .output(GetMutualFundsFamily200ResponseSchema),
  getMutualFundsList: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/list',
      tags: ['mutual_funds'],
      summary: 'MFs directory',
      description:
        'The mutual funds directory endpoint provides a daily updated list of mutual funds, sorted in descending order by their total assets value. This endpoint is useful for retrieving an organized overview of available mutual funds.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        country: v.optional(v.string()),
        fund_family: v.optional(v.string()),
        fund_type: v.optional(v.string()),
        performance_rating: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        risk_rating: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '100',
          ),
        ),
      }),
    )
    .output(GetMutualFundsList200ResponseSchema),
  getMutualFundsType: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/type',
      tags: ['mutual_funds'],
      summary: 'MFs types',
      description:
        'This endpoint provides detailed information on various types of mutual funds, such as equity, bond, and balanced funds, allowing users to understand the different investment options available.',
    })
    .input(v.object({ fund_type: v.optional(v.string()), country: v.optional(v.string()) }))
    .output(GetMutualFundsType200ResponseSchema),
  getMutualFundsWorld: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/world',
      tags: ['mutual_funds'],
      summary: 'MF full data',
      description:
        'The mutual full data endpoint provides detailed information about global mutual funds. It returns a comprehensive dataset that includes a summary of the fund, its performance metrics, risk assessment, ratings, asset composition, purchase details, and sustainability factors. This endpoint is essential for users seeking in-depth insights into mutual funds on a global scale, allowing them to evaluate various aspects such as investment performance, risk levels, and environmental impact.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMutualFundsWorld200ResponseSchema),
  getMutualFundsWorldComposition: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/world/composition',
      tags: ['mutual_funds'],
      summary: 'Composition',
      description:
        'The mutual funds compositions endpoint provides detailed information about the portfolio composition of a specified mutual fund. It returns data on sector allocations, individual holdings, and their respective weighted exposures. This endpoint is useful for users seeking to understand the investment distribution and risk profile of a mutual fund.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMutualFundsWorldComposition200ResponseSchema),
  getMutualFundsWorldPerformance: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/world/performance',
      tags: ['mutual_funds'],
      summary: 'Performance',
      description:
        'The mutual funds performances endpoint provides comprehensive performance data for mutual funds globally. It returns metrics such as trailing returns, annual returns, quarterly returns, and load-adjusted returns.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMutualFundsWorldPerformance200ResponseSchema),
  getMutualFundsWorldPurchaseInfo: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/world/purchase_info',
      tags: ['mutual_funds'],
      summary: 'Purchase info',
      description:
        'The mutual funds purchase information endpoint provides detailed purchasing details for global mutual funds. It returns data on minimum investment requirements, current pricing, and a list of brokerages where the mutual fund can be purchased. This endpoint is useful for users looking to understand the entry requirements and options available for investing in specific mutual funds.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMutualFundsWorldPurchaseInfo200ResponseSchema),
  getMutualFundsWorldRatings: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/world/ratings',
      tags: ['mutual_funds'],
      summary: 'Ratings',
      description:
        'The mutual funds ratings endpoint provides detailed ratings for mutual funds across global markets. It returns data on the performance and quality of mutual funds, including ratings calculated in-house by Twelve Data and from various financial institutions.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMutualFundsWorldRatings200ResponseSchema),
  getMutualFundsWorldRisk: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/world/risk',
      tags: ['mutual_funds'],
      summary: 'Risk',
      description:
        'The mutual funds risk endpoint provides detailed risk metrics for global mutual funds. It returns data such as standard deviation, beta, and Sharpe ratio, which help assess the volatility and risk profile of mutual funds across different markets.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMutualFundsWorldRisk200ResponseSchema),
  getMutualFundsWorldSummary: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/world/summary',
      tags: ['mutual_funds'],
      summary: 'Summary',
      description:
        'The mutual funds summary endpoint provides a concise overview of global mutual funds, including key details such as fund name, symbol, asset class, and region. This endpoint is useful for quickly obtaining essential information about various mutual funds worldwide, aiding in the comparison and selection of funds for investment portfolios.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMutualFundsWorldSummary200ResponseSchema),
  getMutualFundsWorldSustainability: oc
    .route({
      method: 'GET',
      path: '/mutual_funds/world/sustainability',
      tags: ['mutual_funds'],
      summary: 'Sustainability',
      description:
        'The mutual funds sustainability endpoint provides detailed information on the sustainability and Environmental, Social, and Governance (ESG) ratings of global mutual funds. It returns data such as ESG scores, sustainability metrics, and fund identifiers.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetMutualFundsWorldSustainability200ResponseSchema),
  getNatr: oc
    .route({
      method: 'GET',
      path: '/natr',
      tags: ['technical_indicator'],
      summary: 'Normalized average true range',
      description:
        "The Normalized Average True Range (NATR) endpoint provides a volatility indicator that calculates the average range of price movement over a specified period, expressed as a percentage of the security's price. This data allows users to compare volatility levels across different securities easily. The endpoint returns a time series of NATR values, which can be used to assess and compare the price volatility of various financial instruments.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesNatr200ResponseSchema),
  getObv: oc
    .route({
      method: 'GET',
      path: '/obv',
      tags: ['technical_indicator'],
      summary: 'On balance volume',
      description:
        "The On Balance Volume (OBV) endpoint provides a time series of the OBV indicator, which calculates cumulative volume to reflect buying and selling pressure over time. This endpoint returns data that helps users track volume trends in relation to price movements, aiding in the identification of potential trend continuations or reversals in a security's price.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesObv200ResponseSchema),
  getPercentB: oc
    .route({
      method: 'GET',
      path: '/percent_b',
      tags: ['technical_indicator'],
      summary: 'Percent B',
      description:
        "The Percent B (%B) endpoint calculates and returns the %B value, which indicates the position of a security's price relative to its Bollinger Bands. This data helps users determine if a security is near the upper or lower band, potentially signaling overbought or oversold conditions.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        sd: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        ma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesPercentB200ResponseSchema),
  getPivotPointsHl: oc
    .route({
      method: 'GET',
      path: '/pivot_points_hl',
      tags: ['technical_indicator'],
      summary: 'Pivot points high low',
      description:
        'The Pivot Points High Low (PIVOT_POINTS_HL) endpoint calculates key support and resistance levels for a security by analyzing its highest and lowest prices over a specified period. This endpoint returns data that includes pivot points, support levels, and resistance levels, which can be used to identify potential price reversal zones and optimize trade entry and exit strategies.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesPivotPointsHL200ResponseSchema),
  getPlusDi: oc
    .route({
      method: 'GET',
      path: '/plus_di',
      tags: ['technical_indicator'],
      summary: 'Plus directional indicator',
      description:
        "The Plus Directional Indicator endpoint (/plus_di) provides data on the strength of a security's upward price movement by calculating the Plus Directional Indicator (PLUS_DI). It returns a time series of PLUS_DI values, which can be used to assess the intensity of upward trends in a security's price over a specified period.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesPlusDI200ResponseSchema),
  getPlusDm: oc
    .route({
      method: 'GET',
      path: '/plus_dm',
      tags: ['technical_indicator'],
      summary: 'Plus directional movement',
      description:
        'The Plus Directional Movement (PLUS_DM) endpoint calculates the upward price movement of a financial security over a specified period. It returns numerical values representing the magnitude of upward price changes, which can be used to assess the strength of an uptrend. This data is essential for traders and analysts who need to evaluate the bullish momentum of a security.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesPlusDM200ResponseSchema),
  getPpo: oc
    .route({
      method: 'GET',
      path: '/ppo',
      tags: ['technical_indicator'],
      summary: 'Percentage price oscillator',
      description:
        "The Percentage Price Oscillator (PPO) endpoint calculates the percentage difference between two specified moving averages of a financial instrument's price. It returns data that includes the PPO values, which traders can use to identify potential trend reversals and generate trading signals.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        fast_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '12',
          ),
        ),
        slow_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '26',
          ),
        ),
        ma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesPpo200ResponseSchema),
  getPressReleases: oc
    .route({
      method: 'GET',
      path: '/press_releases',
      tags: ['fundamentals'],
      summary: 'Press releases',
      description:
        'The press releases endpoint offers structured, real-time access to official company press releases and corporate announcements from public entities across global markets.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        timezone: v.optional(v.string()),
        language: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '2',
          ),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
      }),
    )
    .output(PressReleasesListParameters200ResponseSchema),
  getPrice: oc
    .route({
      method: 'GET',
      path: '/price',
      tags: ['market_data'],
      summary: 'Latest price',
      description:
        'The latest price endpoint provides the latest market price for a specified financial instrument. It returns a single data point representing the current (or the most recently available) trading price.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetPrice200ResponseSchema),
  getPriceTarget: oc
    .route({
      method: 'GET',
      path: '/price_target',
      tags: ['analysis'],
      summary: 'Price target',
      description:
        "The price target endpoint provides detailed projections of a security's future price as estimated by financial analysts. It returns data including the high, low, and average price targets. This endpoint is useful for users seeking to understand potential future valuations of specific securities based on expert analysis.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
      }),
    )
    .output(GetPriceTarget200ResponseSchema),
  getProfile: oc
    .route({
      method: 'GET',
      path: '/profile',
      tags: ['fundamentals'],
      summary: 'Profile',
      description:
        "The profile endpoint provides detailed company information, including the company's name, industry, sector, CEO, and headquarters location. This data is useful for obtaining a comprehensive overview of a company's business and financial standing.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetProfile200ResponseSchema),
  getQuote: oc
    .route({
      method: 'GET',
      path: '/quote',
      tags: ['market_data'],
      summary: 'Quote',
      description:
        'The quote endpoint provides real-time data for a selected financial instrument, returning essential information such as the latest price, open, high, low, close, volume, and price change. This endpoint is ideal for users needing up-to-date market data to track price movements and trading activity for specific stocks, ETFs, or other securities.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: v.optional(IntervalEnumSchema),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        volume_time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        type: v.optional(TypeEnumSchema),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        eod: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        rolling_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '24',
          ),
        ),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
      }),
    )
    .output(GetQuote200ResponseSchema),
  getRecommendations: oc
    .route({
      method: 'GET',
      path: '/recommendations',
      tags: ['analysis'],
      summary: 'Recommendations',
      description:
        'The recommendations endpoint provides a summary of analyst opinions for a specific stock, delivering an average recommendation categorized as Strong Buy, Buy, Hold, or Sell. It also includes a numerical recommendation score, offering a quick overview of market sentiment based on expert analysis.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
      }),
    )
    .output(GetRecommendations200ResponseSchema),
  getRevenueEstimate: oc
    .route({
      method: 'GET',
      path: '/revenue_estimate',
      tags: ['analysis'],
      summary: 'Revenue estimate',
      description:
        "The revenue estimate endpoint provides a company's projected quarterly and annual revenue figures based on analysts' estimates. This data is useful for users seeking insights into expected company performance, allowing them to compare forecasted sales with historical data or other companies' estimates.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
      }),
    )
    .output(GetRevenueEstimate200ResponseSchema),
  getRoc: oc
    .route({
      method: 'GET',
      path: '/roc',
      tags: ['technical_indicator'],
      summary: 'Rate of change',
      description:
        "The Rate of Change (ROC) endpoint calculates the percentage change in a security's price over a defined period, returning a time series of ROC values. This data helps users track momentum by showing how quickly prices are changing, which can be useful for identifying potential price movements.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesRoc200ResponseSchema),
  getRocp: oc
    .route({
      method: 'GET',
      path: '/rocp',
      tags: ['technical_indicator'],
      summary: 'Rate of change percentage',
      description:
        'The Rate of Change Percentage (ROCP) endpoint calculates and returns the percentage change in the price of a financial security over a user-defined period. This data helps users identify shifts in price momentum and potential trend reversals by providing a clear numerical representation of how much the price has increased or decreased in percentage terms.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesRocp200ResponseSchema),
  getRocr: oc
    .route({
      method: 'GET',
      path: '/rocr',
      tags: ['technical_indicator'],
      summary: 'Rate of change ratio',
      description:
        "The Rate of Change Ratio (ROCR) endpoint calculates and returns the ratio of a security's current price to its price from a specified number of periods ago. This data helps users track price momentum and identify potential trend reversals by providing a clear numerical value that reflects price changes over time.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesRocr200ResponseSchema),
  getRocr100: oc
    .route({
      method: 'GET',
      path: '/rocr100',
      tags: ['technical_indicator'],
      summary: 'Rate of change ratio 100',
      description:
        "The Rate of Change Ratio 100 (ROCR100) endpoint calculates the percentage change in a security's price over a specified period, expressed as a ratio to 100. It returns data that highlights the momentum of the price movement and identifies potential trend reversals. This endpoint is useful for users looking to assess the strength and direction of a security's price trend over time.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesRocr100200ResponseSchema),
  getRsi: oc
    .route({
      method: 'GET',
      path: '/rsi',
      tags: ['technical_indicator'],
      summary: 'Relative strength index',
      description:
        'The Relative Strength Index (RSI) endpoint provides data on the RSI values for a specified financial instrument over a given period. It returns a series of RSI values, which indicate the momentum of price movements and help identify potential overbought or oversold conditions. This data is useful for traders looking to assess the strength of price trends and anticipate possible trend reversals.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesRsi200ResponseSchema),
  getRvol: oc
    .route({
      method: 'GET',
      path: '/rvol',
      tags: ['technical_indicator'],
      summary: 'Relative volume',
      description:
        "The Relative Volume endpoint (/rvol) provides a ratio comparing a security's current trading volume to its average volume over a specified period. This data helps users detect unusual trading activity and assess the strength of price movements, offering insights into potential market breakouts.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesRvol200ResponseSchema),
  getSanctionsSource: oc
    .route({
      method: 'GET',
      path: '/sanctions/{source}',
      tags: ['regulatory'],
      summary: 'Sanctioned entities',
      description:
        'The sanctions entities endpoint provides a comprehensive list of entities sanctioned by a specified authority, such as OFAC, UK, EU, or AU. Users can retrieve detailed information about individuals, organizations, and other entities subject to sanctions from the chosen source, facilitating compliance and risk management processes.',
    })
    .input(v.object({ source: SourceEnumSchema }))
    .output(GetSourceSanctionedEntities200ResponseSchema),
  getSar: oc
    .route({
      method: 'GET',
      path: '/sar',
      tags: ['technical_indicator'],
      summary: 'Parabolic stop and reverse',
      description:
        'The Parabolic Stop and Reverse (SAR) endpoint provides data on potential support and resistance levels for a specified security, using its price and time. This endpoint returns numerical values that help traders determine possible entry and exit points in their trading strategies.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        acceleration: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.02',
            ),
            v.metadata({ default: 0.02 }),
          ),
        ),
        maximum: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.2',
            ),
            v.metadata({ default: 0.2 }),
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesSar200ResponseSchema),
  getSarext: oc
    .route({
      method: 'GET',
      path: '/sarext',
      tags: ['technical_indicator'],
      summary: 'Parabolic stop and reverse extended',
      description:
        'The Parabolic SAR Extended (SAREXT) endpoint provides a customizable version of the Parabolic SAR indicator, which is used to identify potential entry and exit points in trading. Users can adjust parameters such as acceleration factors to tailor the indicator to specific trading strategies. The endpoint returns data points indicating potential trend reversals.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        start_value: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        offset_on_reverse: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        acceleration_limit_long: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.02',
            ),
            v.metadata({ default: 0.02 }),
          ),
        ),
        acceleration_long: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.02',
            ),
            v.metadata({ default: 0.02 }),
          ),
        ),
        acceleration_max_long: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.2',
            ),
            v.metadata({ default: 0.2 }),
          ),
        ),
        acceleration_limit_short: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.02',
            ),
            v.metadata({ default: 0.02 }),
          ),
        ),
        acceleration_short: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.02',
            ),
            v.metadata({ default: 0.02 }),
          ),
        ),
        acceleration_max_short: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.2',
            ),
            v.metadata({ default: 0.2 }),
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesSarExt200ResponseSchema),
  getSma: oc
    .route({
      method: 'GET',
      path: '/sma',
      tags: ['technical_indicator'],
      summary: 'Simple moving average',
      description:
        'The Simple Moving Average (SMA) endpoint calculates and returns the average price of a security over a user-defined time period. This endpoint provides a series of data points that represent the smoothed price trend, which can help users identify potential price movements and evaluate historical price behavior.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesSma200ResponseSchema),
  getSplits: oc
    .route({
      method: 'GET',
      path: '/splits',
      tags: ['fundamentals'],
      summary: 'Splits',
      description:
        'The splits endpoint provides historical data on stock split events for a specified company. It returns details including the date of each split and the corresponding split factor.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        range: v.optional(RangeSplitsEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    )
    .output(GetSplits200ResponseSchema),
  getSplitsCalendar: oc
    .route({
      method: 'GET',
      path: '/splits_calendar',
      tags: ['fundamentals'],
      summary: 'Splits calendar',
      description:
        'The splits calendar endpoint provides a detailed calendar of past stock split events within a specified date range. By setting the `start_date` and `end_date` parameters, users can retrieve a list of stock splits, including the company name, split ratio, and effective date. This endpoint is useful for tracking changes in stock structure and analyzing how past splits affected stock prices.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '100',
          ),
        ),
        page: v.optional(v.optional(v.string(), '1')),
      }),
    )
    .output(v.array(SplitsCalendarResponseItemSchema)),
  getSqrt: oc
    .route({
      method: 'GET',
      path: '/sqrt',
      tags: ['technical_indicator'],
      summary: 'Square root',
      description:
        'The Square Root (SQRT) endpoint computes the square root of a specified numerical input. It returns a single numerical value representing the square root, which can be used in various mathematical computations or financial models requiring this specific transformation.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesSqrt200ResponseSchema),
  getStatistics: oc
    .route({
      method: 'GET',
      path: '/statistics',
      tags: ['fundamentals'],
      summary: 'Statistics',
      description:
        "The statistics endpoint provides a comprehensive snapshot of a company's key financial statistics, including valuation metrics, revenue figures, profit margins, and other essential financial data. This endpoint is ideal for users seeking detailed insights into a company's financial health and performance metrics.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(GetStatistics200ResponseSchema),
  getStddev: oc
    .route({
      method: 'GET',
      path: '/stddev',
      tags: ['technical_indicator'],
      summary: 'Standard deviation',
      description:
        "The Standard Deviation (STDDEV) endpoint calculates the dispersion of a financial instrument's price data from its average value. It returns a numerical value representing the volatility of the asset over a specified period. This endpoint is useful for traders and analysts to assess price variability and identify periods of high or low volatility in the market.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        sd: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesStdDev200ResponseSchema),
  getStoch: oc
    .route({
      method: 'GET',
      path: '/stoch',
      tags: ['technical_indicator'],
      summary: 'Stochastic oscillator',
      description:
        "The Stochastic Oscillator endpoint provides data on a momentum indicator that evaluates a security's closing price relative to its price range over a specified timeframe. It returns values indicating potential overbought or oversold conditions, aiding in identifying possible trend reversals. Users receive the %K and %D values, which are essential for analyzing the momentum and potential turning points in the market.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        fast_k_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        slow_k_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        slow_d_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '3',
          ),
        ),
        slow_kma_type: v.optional(MaTypeEnumSchema),
        slow_dma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesStoch200ResponseSchema),
  getStochf: oc
    .route({
      method: 'GET',
      path: '/stochf',
      tags: ['technical_indicator'],
      summary: 'Stochastic fast',
      description:
        'The Stochastic Fast (STOCHF) endpoint calculates the fast version of the Stochastic Oscillator, providing data on the momentum of a financial instrument by comparing a particular closing price to a range of its prices over a specified period. This endpoint returns the %K and %D values, which are used to identify potential overbought or oversold conditions in the market. It is useful for traders who need quick, responsive insights into price movements, although it may generate more false signals due to its sensitivity.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        fast_k_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        fast_d_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '3',
          ),
        ),
        fast_dma_type: v.optional(MaTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesStochF200ResponseSchema),
  getStochrsi: oc
    .route({
      method: 'GET',
      path: '/stochrsi',
      tags: ['technical_indicator'],
      summary: 'Stochastic relative strength index',
      description:
        'The Stochastic Relative Strength Index (Stochastic RSI) endpoint calculates the Stochastic RSI values for a given financial instrument, providing data on its momentum and potential price reversals. This endpoint returns time-series data, including the %K and %D lines, which help users identify overbought or oversold conditions. Ideal for traders seeking to refine entry and exit points by analyzing short-term price movements.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeStochrsiEnumSchema),
        rsi_length: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        stoch_length: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        k_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '3',
          ),
        ),
        slow_kma_type: v.optional(v.string()),
        d_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '3',
          ),
        ),
        slow_dma_type: v.optional(v.string()),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesStochRsi200ResponseSchema),
  getStocks: oc
    .route({
      method: 'GET',
      path: '/stocks',
      tags: ['reference_data'],
      summary: 'Stocks',
      description:
        'The stocks endpoint provides a daily updated list of all available stock symbols. It returns an array containing the symbols, which can be used to identify and access specific stock data across various services. This endpoint is essential for users needing to retrieve the latest stock symbol information for further data requests or integration into financial applications.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        show_plan: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_delisted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(GetStocks200ResponseSchema),
  getSub: oc
    .route({
      method: 'GET',
      path: '/sub',
      tags: ['technical_indicator'],
      summary: 'Subtraction',
      description:
        'The Subtraction (SUB) endpoint calculates the difference between two input data series, such as technical indicators or price data. It returns a time series of the resulting values, allowing users to compare or normalize data by highlighting the variance between the two series.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type_1: v.optional(SeriesTypeEnumSchema),
        series_type_2: v.optional(SeriesTypeEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesSub200ResponseSchema),
  getSum: oc
    .route({
      method: 'GET',
      path: '/sum',
      tags: ['technical_indicator'],
      summary: 'Summation',
      description:
        'The Summation (SUM) endpoint calculates the cumulative total of a specified data series over a defined time period. It returns a numerical value representing the sum, which can be used to track the aggregate value of financial data, such as stock prices or trading volumes, over time. This endpoint is useful for users needing to compute the total accumulation of a dataset for further analysis or reporting.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesSum200ResponseSchema),
  getSupertrend: oc
    .route({
      method: 'GET',
      path: '/supertrend',
      tags: ['technical_indicator'],
      summary: 'Supertrend',
      description:
        'The Supertrend endpoint provides data on the Supertrend indicator, a tool used to identify potential buy and sell signals in trending markets. It returns values that indicate the current trend direction and potential reversal points based on price, time, and volatility. Users can leverage this data to pinpoint optimal entry and exit points for trades.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        multiplier: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '3',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesSuperTrend200ResponseSchema),
  getSupertrendHeikinashicandles: oc
    .route({
      method: 'GET',
      path: '/supertrend_heikinashicandles',
      tags: ['technical_indicator'],
      summary: 'Supertrend Heikin Ashi candles',
      description:
        'The Supertrend Heikin Ashi candles endpoint provides data combining Supertrend signals with Heikin Ashi candlestick patterns. It returns a series of data points indicating trend direction and smoothed price movements, useful for identifying potential buy or sell opportunities in trading.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
        ),
        multiplier: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '3',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema),
  getSymbolSearch: oc
    .route({
      method: 'GET',
      path: '/symbol_search',
      tags: ['reference_data'],
      summary: 'Symbol search',
      description:
        'The symbol search endpoint allows users to find financial instruments by name or symbol. It returns a list of matching symbols, ordered by relevance, with the most relevant instrument first. This is useful for quickly locating specific stocks, ETFs, or other financial instruments when only partial information is available.',
    })
    .input(
      v.object({
        symbol: v.string(),
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.maxValue(120n),
            ),
            '30',
          ),
        ),
        show_plan: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetSymbolSearch200ResponseSchema),
  getT3ma: oc
    .route({
      method: 'GET',
      path: '/t3ma',
      tags: ['technical_indicator'],
      summary: 'Triple exponential moving average',
      description:
        'The Triple Exponential Moving Average (T3MA) endpoint calculates a smoothed moving average using three exponential moving averages on price data. It returns a dataset that highlights price trends with reduced lag, offering precise trend analysis. This is useful for identifying trend direction and potential reversal points.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        v_factor: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.7',
            ),
            v.metadata({ default: 0.7 }),
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesT3ma200ResponseSchema),
  getTaxInfo: oc
    .route({
      method: 'GET',
      path: '/tax_info',
      tags: ['regulatory'],
      summary: 'Tax information',
      description:
        'The tax information endpoint provides detailed tax-related data for a specified financial instrument, including applicable tax rates and relevant tax codes. This information is essential for users needing to understand the tax implications associated with trading or investing in specific instruments.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
      }),
    )
    .output(GetTaxInfo200ResponseSchema),
  getTechnicalIndicators: oc
    .route({
      method: 'GET',
      path: '/technical_indicators',
      tags: ['reference_data'],
      summary: 'Technical indicators',
      description:
        'The technical indicators endpoint provides a comprehensive list of available technical indicators, each represented as an object. This endpoint is useful for developers looking to integrate a variety of technical analysis tools into their applications, allowing for streamlined access to indicator data without needing to manually configure each one.',
    })
    .output(GetTechnicalIndicators200ResponseSchema),
  getTema: oc
    .route({
      method: 'GET',
      path: '/tema',
      tags: ['technical_indicator'],
      summary: 'Triple exponential moving average',
      description:
        "The Triple Exponential Moving Average (TEMA) endpoint calculates and returns the TEMA values for a specified financial instrument over a given time period. This endpoint provides a series of data points that smooth out price fluctuations by applying three layers of exponential moving averages, allowing users to identify and track underlying trends in the instrument's price movement.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesTema200ResponseSchema),
  getTimeSeries: oc
    .route({
      method: 'GET',
      path: '/time_series',
      tags: ['market_data'],
      summary: 'Time series',
      description:
        'The time series endpoint provides detailed historical data for a specified financial instrument. It returns two main components: metadata, which includes essential information about the instrument, and a time series dataset. The time series consists of chronological entries with Open, High, Low, and Close prices, and for applicable instruments, it also includes trading volume. This endpoint is ideal for retrieving comprehensive historical price data for analysis or visualization purposes.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
      }),
    )
    .output(GetTimeSeries200ResponseSchema),
  getTimeSeriesCross: oc
    .route({
      method: 'GET',
      path: '/time_series/cross',
      tags: ['market_data'],
      summary: 'Time series cross',
      description:
        'The Time Series Cross endpoint calculates and returns historical cross-rate data for exotic forex pairs, cryptocurrencies, or stocks (e.g., Apple Inc. price in Indian Rupees) on the fly. It provides metadata about the requested symbol and a time series array with Open, High, Low, and Close prices, sorted descending by time, enabling analysis of price history and market trends.',
    })
    .input(
      v.object({
        base: v.string(),
        base_type: v.optional(v.string()),
        base_exchange: v.optional(v.string()),
        base_mic_code: v.optional(v.string()),
        quote: v.string(),
        quote_type: v.optional(v.string()),
        quote_exchange: v.optional(v.string()),
        quote_mic_code: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        adjust: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '5',
          ),
        ),
        timezone: v.optional(v.string()),
      }),
    )
    .output(GetTimeSeriesCross200ResponseSchema),
  getTrange: oc
    .route({
      method: 'GET',
      path: '/trange',
      tags: ['technical_indicator'],
      summary: 'True range',
      description:
        'The True Range (TRANGE) endpoint calculates the range of price movement for a specified period, providing a measure of market volatility. It returns data that includes the highest and lowest prices over the period, along with the closing price from the previous period. This information is useful for traders to assess market volatility and adjust their trading strategies accordingly.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesTRange200ResponseSchema),
  getTrima: oc
    .route({
      method: 'GET',
      path: '/trima',
      tags: ['technical_indicator'],
      summary: 'Triangular moving average',
      description:
        'The Triangular Moving Average (TRIMA) endpoint calculates and returns the smoothed average price of a financial security over a specified period, with a focus on central data points. This endpoint provides a balanced view of price trends by applying a double smoothing process, making it useful for identifying underlying price patterns and reducing short-term fluctuations.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesTrima200ResponseSchema),
  getTsf: oc
    .route({
      method: 'GET',
      path: '/tsf',
      tags: ['technical_indicator'],
      summary: 'Time series forecast',
      description:
        'The Time Series Forecast (TSF) endpoint provides projected future price levels using linear regression analysis. It returns data that helps users identify potential support and resistance levels, as well as trend direction in a financial market. This endpoint is useful for traders seeking to anticipate price movements and adjust their strategies accordingly.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesTsf200ResponseSchema),
  getTypprice: oc
    .route({
      method: 'GET',
      path: '/typprice',
      tags: ['technical_indicator'],
      summary: 'Typical price',
      description:
        "The Typical Price (TYPPRICE) endpoint calculates and returns the average of a financial instrument's high, low, and close prices for a given period. This endpoint provides a simplified metric that reflects the central tendency of price movements, useful for traders and analysts who need a straightforward view of price trends.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesTypPrice200ResponseSchema),
  getUltosc: oc
    .route({
      method: 'GET',
      path: '/ultosc',
      tags: ['technical_indicator'],
      summary: 'Ultimate oscillator endpoint',
      description:
        'The Ultimate Oscillator endpoint (/ultosc) calculates a momentum oscillator that integrates short, intermediate, and long-term price movements to detect potential overbought or oversold conditions and possible trend reversals. It returns a time series of oscillator values, which can be used to assess market momentum and identify entry or exit points in trading strategies.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period_1: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '7',
          ),
        ),
        time_period_2: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        time_period_3: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '28',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesUltOsc200ResponseSchema),
  getVar: oc
    .route({
      method: 'GET',
      path: '/var',
      tags: ['technical_indicator'],
      summary: 'Variance',
      description:
        'The Variance (VAR) endpoint calculates the statistical variance of a financial data series, providing a measure of how much the data points deviate from the average value. It returns a numerical value representing this dispersion, which can be used to assess the volatility of a security over a specified period. This information is crucial for traders and analysts who need to evaluate the risk associated with price fluctuations in the market.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesVar200ResponseSchema),
  getVwap: oc
    .route({
      method: 'GET',
      path: '/vwap',
      tags: ['technical_indicator'],
      summary: 'Volume weighted average price',
      description:
        "The Volume Weighted Average Price (VWAP) endpoint provides the VWAP value for a specified stock or asset over a given time period. This indicator calculates the average price at which a security has traded throughout the day, based on both volume and price. It is useful for identifying the true average price of an asset, helping traders to assess the current price relative to the day's average.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        sd_time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        sd: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesVwap200ResponseSchema),
  getWclprice: oc
    .route({
      method: 'GET',
      path: '/wclprice',
      tags: ['technical_indicator'],
      summary: 'Weighted close price',
      description:
        "The Weighted Close Price (WCLPRICE) endpoint calculates a security's average price by giving additional weight to the closing price, using the formula: (High + Low + Close * 2) / 4.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesWclPrice200ResponseSchema),
  getWillr: oc
    .route({
      method: 'GET',
      path: '/willr',
      tags: ['technical_indicator'],
      summary: 'Williams %R',
      description:
        "The Williams %R (WILLR) endpoint calculates the Williams Percent Range, a momentum indicator that evaluates a security's closing price relative to its high-low range over a specified period. This endpoint returns data that helps users identify potential overbought or oversold conditions and possible trend reversals in the market.",
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '14',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesWillR200ResponseSchema),
  getWma: oc
    .route({
      method: 'GET',
      path: '/wma',
      tags: ['technical_indicator'],
      summary: 'Weighted moving average',
      description:
        'The Weighted Moving Average (WMA) endpoint calculates and returns the WMA values for a given security over a specified period. This endpoint provides a time series of weighted averages, where recent prices have a higher influence, allowing users to track and analyze short-term price trends effectively.',
    })
    .input(
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '30',
          ),
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.optional(v.string(), 'Exchange')),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.optional(v.string(), ';')),
        dp: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '-1',
          ),
        ),
        previous_close: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        adjust: v.optional(AdjustEnumSchema),
        series_type: v.optional(SeriesTypeEnumSchema),
        time_period: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '9',
          ),
        ),
        include_ohlc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GetTimeSeriesWma200ResponseSchema),
}

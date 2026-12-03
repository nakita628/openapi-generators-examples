import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const etfGlobalRouter = t.router({
  getEtfGlobalV1Analytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          risk_total_score: Schema.optionalKey(Schema.Number),
          'risk_total_score.gt': Schema.optionalKey(Schema.Number),
          'risk_total_score.gte': Schema.optionalKey(Schema.Number),
          'risk_total_score.lt': Schema.optionalKey(Schema.Number),
          'risk_total_score.lte': Schema.optionalKey(Schema.Number),
          reward_score: Schema.optionalKey(Schema.Number),
          'reward_score.gt': Schema.optionalKey(Schema.Number),
          'reward_score.gte': Schema.optionalKey(Schema.Number),
          'reward_score.lt': Schema.optionalKey(Schema.Number),
          'reward_score.lte': Schema.optionalKey(Schema.Number),
          quant_total_score: Schema.optionalKey(Schema.Number),
          'quant_total_score.gt': Schema.optionalKey(Schema.Number),
          'quant_total_score.gte': Schema.optionalKey(Schema.Number),
          'quant_total_score.lt': Schema.optionalKey(Schema.Number),
          'quant_total_score.lte': Schema.optionalKey(Schema.Number),
          quant_grade: Schema.optionalKey(Schema.String),
          'quant_grade.any_of': Schema.optionalKey(Schema.String),
          'quant_grade.gt': Schema.optionalKey(Schema.String),
          'quant_grade.gte': Schema.optionalKey(Schema.String),
          'quant_grade.lt': Schema.optionalKey(Schema.String),
          'quant_grade.lte': Schema.optionalKey(Schema.String),
          quant_composite_technical: Schema.optionalKey(Schema.Number),
          'quant_composite_technical.gt': Schema.optionalKey(Schema.Number),
          'quant_composite_technical.gte': Schema.optionalKey(Schema.Number),
          'quant_composite_technical.lt': Schema.optionalKey(Schema.Number),
          'quant_composite_technical.lte': Schema.optionalKey(Schema.Number),
          quant_composite_sentiment: Schema.optionalKey(Schema.Number),
          'quant_composite_sentiment.gt': Schema.optionalKey(Schema.Number),
          'quant_composite_sentiment.gte': Schema.optionalKey(Schema.Number),
          'quant_composite_sentiment.lt': Schema.optionalKey(Schema.Number),
          'quant_composite_sentiment.lte': Schema.optionalKey(Schema.Number),
          quant_composite_behavioral: Schema.optionalKey(Schema.Number),
          'quant_composite_behavioral.gt': Schema.optionalKey(Schema.Number),
          'quant_composite_behavioral.gte': Schema.optionalKey(Schema.Number),
          'quant_composite_behavioral.lt': Schema.optionalKey(Schema.Number),
          'quant_composite_behavioral.lte': Schema.optionalKey(Schema.Number),
          quant_composite_fundamental: Schema.optionalKey(Schema.Number),
          'quant_composite_fundamental.gt': Schema.optionalKey(Schema.Number),
          'quant_composite_fundamental.gte': Schema.optionalKey(Schema.Number),
          'quant_composite_fundamental.lt': Schema.optionalKey(Schema.Number),
          'quant_composite_fundamental.lte': Schema.optionalKey(Schema.Number),
          quant_composite_global: Schema.optionalKey(Schema.Number),
          'quant_composite_global.gt': Schema.optionalKey(Schema.Number),
          'quant_composite_global.gte': Schema.optionalKey(Schema.Number),
          'quant_composite_global.lt': Schema.optionalKey(Schema.Number),
          'quant_composite_global.lte': Schema.optionalKey(Schema.Number),
          quant_composite_quality: Schema.optionalKey(Schema.Number),
          'quant_composite_quality.gt': Schema.optionalKey(Schema.Number),
          'quant_composite_quality.gte': Schema.optionalKey(Schema.Number),
          'quant_composite_quality.lt': Schema.optionalKey(Schema.Number),
          'quant_composite_quality.lte': Schema.optionalKey(Schema.Number),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('composite_ticker.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              composite_ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The stock ticker symbol used to identify this ETF product on exchanges.',
                }),
              ),
              effective_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                }),
              ),
              processed_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'The date showing when ETF Global received and processed the data.',
                }),
              ),
              quant_composite_behavioral: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Behavioral analysis score measuring investor psychology and market behavior patterns.',
                }),
              ),
              quant_composite_fundamental: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
                }),
              ),
              quant_composite_global: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Overall global theme score combining sector and country analysis for macro investment views.',
                }),
              ),
              quant_composite_quality: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
                }),
              ),
              quant_composite_sentiment: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
                }),
              ),
              quant_composite_technical: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
                }),
              ),
              quant_fundamental_div: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
                }),
              ),
              quant_fundamental_pb: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
                }),
              ),
              quant_fundamental_pcf: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
                }),
              ),
              quant_fundamental_pe: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
                }),
              ),
              quant_global_country: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Quantitative score analyzing global country themes and country-specific market factors.',
                }),
              ),
              quant_global_sector: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Quantitative score analyzing global sector themes and sector-specific performance factors.',
                }),
              ),
              quant_grade: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
                }),
              ),
              quant_quality_diversification: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
                }),
              ),
              quant_quality_firm: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
                }),
              ),
              quant_quality_liquidity: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
                }),
              ),
              quant_sentiment_iv: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Market sentiment score derived from implied volatility levels in options markets.',
                }),
              ),
              quant_sentiment_pc: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Market sentiment score derived from put/call option ratios and options activity.',
                }),
              ),
              quant_sentiment_si: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Market sentiment score based on short interest levels and short selling activity.',
                }),
              ),
              quant_technical_it: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Intermediate-term technical analysis score evaluating medium-term price trends.',
                }),
              ),
              quant_technical_lt: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Long-term technical analysis score assessing extended price trend patterns.',
                }),
              ),
              quant_technical_st: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Short-term technical analysis score based on recent price movements and trading patterns.',
                }),
              ),
              quant_total_score: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
                }),
              ),
              reward_score: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
                }),
              ),
              risk_country: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "A component score assessing country-specific risks based on the ETF's geographic exposure.",
                }),
              ),
              risk_deviation: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'A component score measuring how much the ETF deviates from expected performance.',
                }),
              ),
              risk_efficiency: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
                }),
              ),
              risk_liquidity: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'A component score measuring the liquidity risk and ease of trading the ETF.',
                }),
              ),
              risk_structure: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "A component score evaluating risks related to the ETF's structural design and mechanics.",
                }),
              ),
              risk_total_score: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
                }),
              ),
              risk_volatility: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "A component score measuring the volatility risk of the ETF's price movements.",
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfGlobalV1Constituents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
          constituent_ticker: Schema.optionalKey(Schema.String),
          'constituent_ticker.any_of': Schema.optionalKey(Schema.String),
          'constituent_ticker.gt': Schema.optionalKey(Schema.String),
          'constituent_ticker.gte': Schema.optionalKey(Schema.String),
          'constituent_ticker.lt': Schema.optionalKey(Schema.String),
          'constituent_ticker.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          us_code: Schema.optionalKey(Schema.String),
          'us_code.any_of': Schema.optionalKey(Schema.String),
          'us_code.gt': Schema.optionalKey(Schema.String),
          'us_code.gte': Schema.optionalKey(Schema.String),
          'us_code.lt': Schema.optionalKey(Schema.String),
          'us_code.lte': Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          'isin.any_of': Schema.optionalKey(Schema.String),
          'isin.gt': Schema.optionalKey(Schema.String),
          'isin.gte': Schema.optionalKey(Schema.String),
          'isin.lt': Schema.optionalKey(Schema.String),
          'isin.lte': Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          'figi.any_of': Schema.optionalKey(Schema.String),
          'figi.gt': Schema.optionalKey(Schema.String),
          'figi.gte': Schema.optionalKey(Schema.String),
          'figi.lt': Schema.optionalKey(Schema.String),
          'figi.lte': Schema.optionalKey(Schema.String),
          sedol: Schema.optionalKey(Schema.String),
          'sedol.any_of': Schema.optionalKey(Schema.String),
          'sedol.gt': Schema.optionalKey(Schema.String),
          'sedol.gte': Schema.optionalKey(Schema.String),
          'sedol.lt': Schema.optionalKey(Schema.String),
          'sedol.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('composite_ticker.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              asset_class: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
                }),
              ),
              composite_ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The stock ticker symbol of the ETF that holds these constituent securities.',
                }),
              ),
              constituent_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The full company or security name of the constituent holding.',
                }),
              ),
              constituent_rank: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
                }),
              constituent_ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The stock ticker symbol of the individual security held within the ETF.',
                }),
              ),
              country_of_exchange: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The country where the exchange that lists this constituent security is located.',
                }),
              ),
              currency_traded: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The local currency in which this constituent security is denominated and traded.',
                }),
              ),
              effective_date: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({
                description:
                  'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
              }),
              exchange: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name of the stock exchange where this constituent security is primarily traded.',
                }),
              ),
              figi: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
                }),
              ),
              isin: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The International Securities Identification Number, a global standard for identifying securities.',
                }),
              ),
              market_value: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The total market value of this constituent position held by the ETF.',
                }),
              ),
              processed_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'The date showing when ETF Global received and processed the data.',
                }),
              ),
              security_type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
                }),
              ),
              sedol: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
                }),
              ),
              shares_held: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The number of shares of this constituent security that the ETF currently owns.',
                }),
              ),
              us_code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A unique identifier code for the constituent security in US markets.',
                }),
              ),
              weight: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfGlobalV1FundFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('composite_ticker.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              composite_ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The stock ticker symbol used to identify this ETF on exchanges.',
                }),
              ),
              effective_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                }),
              ),
              fund_flow: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
                }),
              ),
              nav: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
                }),
              ),
              processed_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'The date showing when ETF Global received and processed the data.',
                }),
              ),
              shares_outstanding: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The total number of ETF shares currently issued and outstanding in the market.',
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfGlobalV1Profiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('composite_ticker.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              administrator: Schema.optionalKey(
                Schema.String.annotate({ description: 'The administrator of the ETF.' }),
              ),
              advisor: Schema.optionalKey(
                Schema.String.annotate({ description: 'The investment advisor of the ETF.' }),
              ),
              asset_class: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                }),
              ),
              aum: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The total assets under management, representing the current market value of all assets held by the ETF.',
                }),
              ),
              avg_daily_trading_volume: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
                }),
              ),
              bid_ask_spread: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
                }),
              ),
              call_volume: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Call options volume.' }),
              ),
              category: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The broad investment category that describes the ETF's investment focus and strategy.",
                }),
              ),
              composite_ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The stock ticker symbol used to identify this ETF product on exchanges.',
                }),
              ),
              coupon_exposure: Schema.optionalKey(
                Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.Number })).annotate({
                  description: 'Coupon exposure breakdown for fixed income ETFs.',
                }),
              ),
              creation_fee: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The fee for creating new shares of the ETF.',
                }),
              ),
              creation_unit_size: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The size of creation units for the ETF.' }),
              ),
              currency_exposure: Schema.optionalKey(
                Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.Number })).annotate({
                  description: 'Currency exposure breakdown of the ETF.',
                }),
              ),
              custodian: Schema.optionalKey(
                Schema.String.annotate({ description: 'The custodian of the ETF assets.' }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The official name and description of the ETF product.',
                }),
              ),
              development_class: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                }),
              ),
              discount_premium: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Discount or premium to net asset value.' }),
              ),
              distribution_frequency: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'How frequently the ETF makes distributions.',
                }),
              ),
              distributor: Schema.optionalKey(
                Schema.String.annotate({ description: 'The distributor of the ETF.' }),
              ),
              effective_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                }),
              ),
              fee_waivers: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Any fee waivers applied to the ETF.' }),
              ),
              fiscal_year_end: Schema.optionalKey(
                Schema.String.annotate({ description: 'The fiscal year end date for the ETF.' }),
              ),
              focus: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                }),
              ),
              futures_commission_merchant: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The futures commission merchant, if applicable.',
                }),
              ),
              geographic_exposure: Schema.optionalKey(
                Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.Number })).annotate({
                  description: 'Geographic exposure breakdown of the ETF.',
                }),
              ),
              inception_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The date when this ETF was first launched and became available for trading.',
                }),
              ),
              industry_exposure: Schema.optionalKey(
                Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.Number })).annotate({
                  description: 'Industry exposure breakdown of the ETF.',
                }),
              ),
              industry_group_exposure: Schema.optionalKey(
                Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.Number })).annotate({
                  description: 'Industry group exposure breakdown of the ETF.',
                }),
              ),
              issuer: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The financial institution or fund company that created and sponsors this ETF.',
                }),
              ),
              lead_market_maker: Schema.optionalKey(
                Schema.String.annotate({ description: 'The lead market maker for the ETF.' }),
              ),
              leverage_style: Schema.String.annotate({
                description:
                  "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
              }),
              levered_amount: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                }),
              ),
              listing_exchange: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The primary exchange where the ETF is listed.',
                }),
              ),
              management_classification: Schema.String.annotate({
                description:
                  'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
              }),
              management_fee: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
                }),
              ),
              maturity_exposure: Schema.optionalKey(
                Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.Number })).annotate({
                  description: 'Maturity exposure breakdown for fixed income ETFs.',
                }),
              ),
              net_expenses: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Net expenses after waivers.' }),
              ),
              num_holdings: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of holdings in the ETF.' }),
              ),
              options_available: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Availability of options on the ETF.',
                }),
              ),
              options_volume: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Options trading volume for the ETF.' }),
              ),
              other_expenses: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Other expenses charged by the ETF.' }),
              ),
              portfolio_manager: Schema.optionalKey(
                Schema.String.annotate({ description: 'The portfolio manager of the ETF.' }),
              ),
              primary_benchmark: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The main index or benchmark that this ETF is designed to track or replicate.',
                }),
              ),
              processed_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'The date showing when ETF Global received and processed the data.',
                }),
              ),
              product_type: Schema.String.annotate({
                description:
                  "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
              }),
              put_call_ratio: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Put/call ratio for options on the ETF.' }),
              ),
              put_volume: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Put options volume.' }),
              ),
              region: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The geographic region or area of the world where the ETF concentrates its investments.',
                }),
              ),
              sector_exposure: Schema.optionalKey(
                Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.Number })).annotate({
                  description: 'Sector exposure breakdown of the ETF.',
                }),
              ),
              short_interest: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Short interest in the ETF.' }),
              ),
              subadvisor: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The subadvisor of the ETF, if applicable.',
                }),
              ),
              subindustry_exposure: Schema.optionalKey(
                Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.Number })).annotate({
                  description: 'Sub-industry exposure breakdown of the ETF.',
                }),
              ),
              tax_classification: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                }),
              ),
              total_expenses: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
                }),
              ),
              transfer_agent: Schema.optionalKey(
                Schema.String.annotate({ description: 'The transfer agent for the ETF.' }),
              ),
              trustee: Schema.optionalKey(
                Schema.String.annotate({ description: 'The trustee of the ETF.' }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfGlobalV1Taxonomies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('composite_ticker.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              asset_class: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                }),
              ),
              category: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The broad investment category that describes the ETF's investment focus and strategy.",
                }),
              ),
              composite_ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The stock ticker symbol used to identify this ETF product on exchanges.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The specific country focus of the ETF, if applicable.',
                }),
              ),
              credit_quality_rating: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Credit quality rating for fixed income ETFs.',
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The official name and description of the ETF product.',
                }),
              ),
              development_class: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                }),
              ),
              duration: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The duration characteristics for fixed income ETFs.',
                }),
              ),
              effective_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                }),
              ),
              esg: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Environmental, Social, and Governance characteristics.',
                }),
              ),
              exposure_mechanism: Schema.optionalKey(
                Schema.String.annotate({ description: 'The mechanism used to achieve exposure.' }),
              ),
              factor: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Factor exposure characteristics of the ETF.',
                }),
              ),
              focus: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                }),
              ),
              hedge_reset: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The frequency of hedge reset, if applicable.',
                }),
              ),
              holdings_disclosure_frequency: Schema.optionalKey(
                Schema.String.annotate({ description: 'How frequently holdings are disclosed.' }),
              ),
              inception_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The date when this ETF was first launched and became available for trading.',
                }),
              ),
              isin: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
                }),
              ),
              issuer: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The financial institution or fund company that created and sponsors this ETF.',
                }),
              ),
              leverage_reset: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The frequency of leverage reset, if applicable.',
                }),
              ),
              leverage_style: Schema.String.annotate({
                description:
                  "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
              }),
              levered_amount: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                }),
              ),
              management_classification: Schema.String.annotate({
                description:
                  'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
              }),
              management_style: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
                }),
              ),
              maturity: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The maturity profile for fixed income ETFs.',
                }),
              ),
              objective: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The primary investment objective of the ETF.',
                }),
              ),
              primary_benchmark: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The main index or benchmark that this ETF is designed to track or replicate.',
                }),
              ),
              processed_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'The date showing when ETF Global received and processed the data.',
                }),
              ),
              product_type: Schema.String.annotate({
                description:
                  "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
              }),
              rebalance_frequency: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'How frequently the ETF rebalances its holdings.',
                }),
              ),
              reconstitution_frequency: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'How frequently the index is reconstituted.',
                }),
              ),
              region: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The geographic region or area of the world where the ETF concentrates its investments.',
                }),
              ),
              secondary_objective: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The secondary investment objective, if applicable.',
                }),
              ),
              selection_methodology: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The methodology used to select securities.',
                }),
              ),
              selection_universe: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The universe from which securities are selected.',
                }),
              ),
              strategic_focus: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The strategic investment focus of the ETF.',
                }),
              ),
              targeted_focus: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The targeted investment focus of the ETF.',
                }),
              ),
              tax_classification: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                }),
              ),
              us_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A unique identifier code that identifies this ETF in US markets.',
                }),
              ),
              weighting_methodology: Schema.optionalKey(
                Schema.String.annotate({ description: 'The methodology used to weight holdings.' }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

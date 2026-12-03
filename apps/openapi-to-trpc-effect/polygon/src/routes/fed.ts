import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const fedRouter = t.router({
  getFedV1FundingConditions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date.asc'))),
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
              date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'Calendar date of the observation (YYYY-MM-DD).' }),
              ),
              effective_fed_funds_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Federal Funds Effective Rate as a percentage (DFF series from FRED); published daily.',
                }),
              ),
              effective_fed_funds_volume: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Total transaction volume underlying the effective federal funds rate calculation, in billions of U.S. dollars; reported on business days.',
                }),
              ),
              fed_funds_target_lower: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Lower bound of the federal funds target range as a percentage (DFEDTARL series from FRED); posted every calendar day.',
                }),
              ),
              fed_funds_target_upper: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Upper bound of the federal funds target range as a percentage (DFEDTARU series from FRED); posted every calendar day.',
                }),
              ),
              fed_overnight_repo_treasury_amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'NY Fed overnight repo operation amount against Treasury collateral, in billions of U.S. dollars (RPONTSYD series from FRED); reported on business days.',
                }),
              ),
              fed_overnight_reverse_repo_treasury_amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'NY Fed overnight reverse repo operation amount against Treasury collateral, in billions of U.S. dollars (RRPONTSYD series from FRED); reported on business days.',
                }),
              ),
              financial_commercial_paper_90d_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    '90-day AA financial commercial paper interest rate as a percentage, quoted on a discount basis (DCPF3M series from FRED); reported on business days, with occasional source-level gaps.',
                }),
              ),
              interest_on_reserve_balances: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Interest rate paid on reserve balances as a percentage (IORB series from FRED); posted every calendar day.',
                }),
              ),
              nonfinancial_commercial_paper_90d_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    '90-day AA nonfinancial commercial paper interest rate as a percentage, quoted on a discount basis (DCPN3M series from FRED); reported on business days, with occasional source-level gaps.',
                }),
              ),
              obfr_25th_percentile: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    '25th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
                }),
              ),
              obfr_75th_percentile: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    '75th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
                }),
              ),
              obfr_volume: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Total transaction volume underlying the OBFR calculation, in billions of U.S. dollars; reported on business days.',
                }),
              ),
              overnight_bank_funding_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Overnight Bank Funding Rate (OBFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
                }),
              ),
              secured_overnight_financing_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Secured Overnight Financing Rate (SOFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
                }),
              ),
              sofr_25th_percentile: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    '25th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
                }),
              ),
              sofr_75th_percentile: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    '75th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
                }),
              ),
              sofr_volume: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Total transaction volume underlying the SOFR calculation, in billions of U.S. dollars; reported on business days.',
                }),
              ),
              tgcr_25th_percentile: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    '25th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
                }),
              ),
              tgcr_75th_percentile: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    '75th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
                }),
              ),
              tri_party_general_collateral_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Tri-Party General Collateral Rate (TGCR) as a percentage; published by the Federal Reserve Bank of New York as a repo reference rate and reported on business days.',
                }),
              ),
              tri_party_general_collateral_volume: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Total transaction volume underlying the TGCR calculation, in billions of U.S. dollars; reported on business days.',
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
  getFedV1Inflation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date.asc'))),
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
              cpi: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Consumer Price Index (CPI) for All Urban Consumers — a standard measure of headline inflation based on a fixed basket of goods and services, not seasonally adjusted.',
                }),
              ),
              cpi_core: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Core Consumer Price Index — the CPI excluding food and energy, used to understand underlying inflation trends without short-term volatility.',
                }),
              ),
              cpi_year_over_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Year-over-year percentage change in the headline CPI — the most commonly cited inflation rate in public discourse and economic policy.',
                }),
              ),
              date: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Calendar date of the observation (YYYY‑MM‑DD).',
                }),
              ),
              pce: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Personal Consumption Expenditures (PCE) Price Index — a broader measure of inflation used by the Federal Reserve, reflecting actual consumer spending patterns and updated basket weights.',
                }),
              ),
              pce_core: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    "Core PCE Price Index — excludes food and energy prices from the PCE index, and is the Fed's preferred measure of underlying inflation.",
                }),
              ),
              pce_spending: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Nominal Personal Consumption Expenditures — total dollar value of consumer spending in the U.S. economy, reported in billions of dollars and not adjusted for inflation.',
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
  getFedV1InflationExpectations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date.asc'))),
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
              date: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Calendar date of the observation (YYYY‑MM‑DD).',
                }),
              ),
              forward_years_5_to_10: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    "5-Year, 5-Year Forward Inflation Expectation Rate — the market's expectation of average annual inflation for the 5-year period beginning 5 years from now, based on the spread between forward nominal and real yields.",
                }),
              ),
              market_10_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    "10-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 10 years, based on the spread between 10-year nominal Treasury yields and 10-year TIPS yields.",
                }),
              ),
              market_5_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    "5-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 5 years, based on the spread between 5-year nominal Treasury yields and 5-year TIPS yields.",
                }),
              ),
              model_10_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The Cleveland Fed’s 10-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                }),
              ),
              model_1_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The Cleveland Fed’s 1-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                }),
              ),
              model_30_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The Cleveland Fed’s 30-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                }),
              ),
              model_5_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The Cleveland Fed’s 5-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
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
  getFedV1LaborMarket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date.asc'))),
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
              avg_hourly_earnings: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Average hourly earnings of all employees on private nonfarm payrolls in USD (CES0500000003 series from FRED).',
                }),
              ),
              date: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Calendar date of the observation (YYYY-MM-DD).',
                }),
              ),
              job_openings: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description: 'Total nonfarm job openings in thousands (JTSJOL series from FRED).',
                }),
              ),
              labor_force_participation_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Civilian labor force participation rate as a percentage of the civilian noninstitutional population (CIVPART series from FRED).',
                }),
              ),
              unemployment_rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Civilian unemployment rate as a percentage of the labor force (UNRATE series from FRED).',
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
  getFedV1TreasuryYields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date.asc'))),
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
              date: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Calendar date of the yield observation (YYYY-MM-DD).',
                }),
              ),
              yield_10_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_1_month: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 1-Month Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_1_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 1-Year Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_20_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 20-Year Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_2_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_30_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 30-Year Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_3_month: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 3-Month Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_3_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 3-Year Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_5_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 5-Year Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_6_month: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 6-Month Constant Maturity, Quoted on an Investment Basis',
                }),
              ),
              yield_7_year: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Market Yield on U.S. Treasury Securities at 7-Year Constant Maturity, Quoted on an Investment Basis',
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
})

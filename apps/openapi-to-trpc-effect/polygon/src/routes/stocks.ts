import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const stocksRouter = t.router({
  getStocksDevTradesTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sip_timestamp: Schema.optionalKey(Schema.String),
          'sip_timestamp.gt': Schema.optionalKey(Schema.String),
          'sip_timestamp.gte': Schema.optionalKey(Schema.String),
          'sip_timestamp.lt': Schema.optionalKey(Schema.String),
          'sip_timestamp.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('sip_timestamp.desc')),
          ),
          ticker: Schema.String,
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
              conditions: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                }),
              ),
              correction: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'The trade correction indicator.' }),
              ),
              exchange: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
                }),
              ),
              participant_timestamp: Schema.optionalKey(
                Schema.Union([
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
                      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
                  }),
              ),
              price: Schema.Number.annotate({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              }),
              sequence_number: Schema.Union([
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
                    'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
                }),
              sip_timestamp: Schema.Union([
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
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                }),
              size: Schema.Number.check(Schema.isInt32()).annotate({
                description: 'The size of a trade (also known as volume).',
              }),
              size_fraction: Schema.Union([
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
                  description: 'The fractional size of a trade (also known as volume).',
                }),
              tape: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                }),
              ),
              ticker: Schema.String.annotate({ description: 'The ticker symbol.' }),
              trf_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The ID for the Trade Reporting Facility where the trade took place.',
                }),
              ),
              trf_timestamp: Schema.optionalKey(
                Schema.Union([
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
                      'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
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
  getStocksFilings10KVXSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          section: Schema.optionalKey(Schema.Literals(['business', 'risk_factors'])),
          'section.any_of': Schema.optionalKey(Schema.Literals(['business', 'risk_factors'])),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          period_end: Schema.optionalKey(Schema.String),
          'period_end.gt': Schema.optionalKey(Schema.String),
          'period_end.gte': Schema.optionalKey(Schema.String),
          'period_end.lt': Schema.optionalKey(Schema.String),
          'period_end.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('period_end.desc'))),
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
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SEC Central Index Key (10 digits, zero-padded).',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'SEC URL source for the full filing.' }),
              ),
              period_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
                }),
              ),
              section: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
                }),
              ),
              text: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Full raw text content of the section, including headers and formatting.',
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'Stock ticker symbol for the company.' }),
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
  getStocksFilings10KVX0Sections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          section: Schema.optionalKey(Schema.Literals(['business', 'risk_factors'])),
          'section.any_of': Schema.optionalKey(Schema.Literals(['business', 'risk_factors'])),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          period_end: Schema.optionalKey(Schema.String),
          'period_end.gt': Schema.optionalKey(Schema.String),
          'period_end.gte': Schema.optionalKey(Schema.String),
          'period_end.lt': Schema.optionalKey(Schema.String),
          'period_end.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('period_end.desc'))),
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
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SEC Central Index Key (10 digits, zero-padded).',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'SEC URL source for the full filing.' }),
              ),
              period_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
                }),
              ),
              section: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
                }),
              ),
              text: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Full raw text content of the section, including headers and formatting.',
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'Stock ticker symbol for the company.' }),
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
  getStocksFilings8KVXDisclosures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.any_of': Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          tertiary_category: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('filing_date.desc'))),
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
              accession_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique SEC accession number for the filing (e.g., '0000320193-25-000010').",
                }),
              ),
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SEC Central Index Key of the filer (10 digits, zero-padded).',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Direct URL to the full submission text file for the filing on SEC EDGAR.',
                }),
              ),
              primary_category: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Top-level disclosure category (e.g., 'financial_results'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
                }),
              ),
              secondary_category: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Mid-level disclosure category (e.g., 'earnings_announcement'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
                }),
              ),
              supporting_text: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A verbatim excerpt from the filing text supporting the assigned categories.',
                }),
              ),
              tertiary_category: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Most specific disclosure category (e.g., 'quarterly_results'). Filtering on this column must use an exact match. See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
                }),
              ),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of ticker symbols for the filing company. Multiple symbols may indicate different share classes; empty if no ticker is currently mapped to the filer.',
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
  getStocksFilings8KVXText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          form_type: Schema.optionalKey(Schema.String),
          'form_type.any_of': Schema.optionalKey(Schema.String),
          'form_type.gt': Schema.optionalKey(Schema.String),
          'form_type.gte': Schema.optionalKey(Schema.String),
          'form_type.lt': Schema.optionalKey(Schema.String),
          'form_type.lte': Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('filing_date.desc'))),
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
              accession_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SEC accession number uniquely identifying the filing (e.g., '0000004962-25-000002').",
                }),
              ),
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SEC Central Index Key (10 digits, zero-padded).',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'SEC URL source for the full filing.' }),
              ),
              form_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "SEC form type (e.g., '8-K', '8-K/A' for amendments).",
                }),
              ),
              items_text: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Parsed text content from the 8-K filing, including item numbers and descriptions.',
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'Stock ticker symbol for the company.' }),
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
  getStocksFilingsVX13F: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filer_cik: Schema.optionalKey(Schema.String),
          'filer_cik.any_of': Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('filing_date.desc'))),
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
              accession_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique SEC accession number for the filing (e.g., '0000950123-24-011775').",
                }),
              ),
              cusip: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The CUSIP identifier for the held security.',
                }),
              ),
              file_number: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The 13F-specific file number assigned to the filer.',
                }),
              ),
              filer_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key (10 digits, zero-padded) of the filing entity.',
                }),
              ),
              filer_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Name of the institutional investment manager filing the report, as reported on the filing's cover page. Null for older text-format filings (before mid-2013), which do not report it in a structured field.",
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Direct URL to the filing on the SEC EDGAR website.',
                }),
              ),
              film_number: Schema.optionalKey(
                Schema.String.annotate({ description: 'SEC EDGAR film number for the filing.' }),
              ),
              form_type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SEC form type (e.g., '13F-HR' for holdings report, '13F-HR/A' for amended report).",
                }),
              ),
              investment_discretion: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of investment discretion. Possible values: SOLE, SHARED, DFND (defined).',
                }),
              ),
              issuer_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the company whose securities are held.',
                }),
              ),
              market_value: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'Market value of the holding in USD.' }),
              ),
              other_managers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'List of names of other manager(s) sharing investment discretion over the reported holdings, if applicable.',
                }),
              ),
              period: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The quarter end date that the filing covers (formatted as YYYY-MM-DD).',
                }),
              ),
              put_call: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Indicates if the holding is a put or call option. Possible values: PUT, CALL, or empty for common stock.',
                }),
              ),
              shares_or_principal_amount: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'Number of shares or principal amount held.' }),
              ),
              shares_or_principal_type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of amount reported. Possible values: SH (shares), PRN (principal amount).',
                }),
              ),
              title_of_class: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Description of the class of securities held (e.g., 'COM', 'CL A').",
                }),
              ),
              voting_authority_none: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'Number of shares with no voting authority.' }),
              ),
              voting_authority_shared: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'Number of shares with shared voting authority.' }),
              ),
              voting_authority_sole: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'Number of shares with sole voting authority.' }),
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
  getStocksFilingsVXForm3: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issuer_cik: Schema.optionalKey(Schema.String),
          'issuer_cik.any_of': Schema.optionalKey(Schema.String),
          owner_cik: Schema.optionalKey(Schema.String),
          'owner_cik.any_of': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          form_type: Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('filing_date.desc'))),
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
              accession_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
                }),
              ),
              aff_10b5_one: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
                }),
              ),
              date_of_original_submission: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date of the original filing submission for amendment filings (3/A). Null for initial filings (formatted as YYYY-MM-DD).',
                }),
              ),
              direct_or_indirect: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Whether ownership is direct ('D') or indirect ('I').",
                }),
              ),
              exercise_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                }),
              ),
              exercise_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Exercise or conversion price of derivative securities in USD.',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Direct URL to the filing on the SEC EDGAR website.',
                }),
              ),
              footnotes: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    description: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                  }),
                ).annotate({
                  description:
                    'List of footnotes from the filing that are relevant to this row, each with an id and description.',
                }),
              ),
              form_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "SEC form type ('3' for initial filing, '3/A' for amendments).",
                }),
              ),
              is_director: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the reporting owner is a director of the issuer.',
                }),
              ),
              is_officer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the reporting owner is an officer of the issuer.',
                }),
              ),
              is_other: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner has another relationship with the issuer.',
                }),
              ),
              is_ten_percent_owner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner holds 10% or more of a class of equity securities.',
                }),
              ),
              issuer_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                }),
              ),
              issuer_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the issuer company as reported in the filing.',
                }),
              ),
              nature_of_ownership: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
                }),
              ),
              not_subject_to_section_16: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
                }),
              ),
              officer_title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Title of the officer, if the reporting owner is an officer.',
                }),
              ),
              owner_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                }),
              ),
              owner_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the reporting owner (individual or entity).',
                }),
              ),
              period_of_report: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'Date of the event triggering the filing (formatted as YYYY-MM-DD).',
                }),
              ),
              remarks: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Additional remarks included in the filing.',
                }),
              ),
              security_title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
                }),
              ),
              security_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Type of security ('non-derivative' or 'derivative').",
                }),
              ),
              shares_owned: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of shares beneficially owned.' }),
              ),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
                }),
              ),
              underlying_security_shares: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of underlying shares for derivative holdings.',
                }),
              ),
              underlying_security_title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Title of the underlying security for derivative holdings.',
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
  getStocksFilingsVXForm4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issuer_cik: Schema.optionalKey(Schema.String),
          'issuer_cik.any_of': Schema.optionalKey(Schema.String),
          owner_cik: Schema.optionalKey(Schema.String),
          'owner_cik.any_of': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          form_type: Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          transaction_code: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('filing_date.desc'))),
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
              accession_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
                }),
              ),
              aff_10b5_one: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
                }),
              ),
              date_of_original_submission: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date of the original filing submission for amendment filings (4/A). Null for standard filings (formatted as YYYY-MM-DD).',
                }),
              ),
              deemed_execution_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
                }),
              ),
              direct_or_indirect: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Whether ownership is direct ('D') or indirect ('I').",
                }),
              ),
              equity_swap_involved: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether an equity swap was involved in the transaction.',
                }),
              ),
              exercise_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                }),
              ),
              exercise_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Exercise or conversion price of derivative securities in USD.',
                }),
              ),
              expiration_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Direct URL to the filing on the SEC EDGAR website.',
                }),
              ),
              footnotes: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    description: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                  }),
                ).annotate({
                  description:
                    'List of footnotes from the filing that are relevant to this row, each with an id and description.',
                }),
              ),
              form_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "SEC form type ('4' for standard filing, '4/A' for amendments).",
                }),
              ),
              is_director: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the reporting owner is a director of the issuer.',
                }),
              ),
              is_officer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the reporting owner is an officer of the issuer.',
                }),
              ),
              is_other: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner has another relationship with the issuer.',
                }),
              ),
              is_ten_percent_owner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner holds 10% or more of a class of equity securities.',
                }),
              ),
              issuer_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                }),
              ),
              issuer_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the issuer company as reported in the filing.',
                }),
              ),
              nature_of_ownership: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
                }),
              ),
              not_subject_to_section_16: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
                }),
              ),
              officer_title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Title of the officer, if the reporting owner is an officer.',
                }),
              ),
              owner_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                }),
              ),
              owner_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the reporting owner (individual or entity).',
                }),
              ),
              period_of_report: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'Date of the event triggering the filing (formatted as YYYY-MM-DD).',
                }),
              ),
              record_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Type of record in the filing (e.g., 'transaction', 'holding').",
                }),
              ),
              remarks: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Additional remarks included in the filing.',
                }),
              ),
              security_title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
                }),
              ),
              security_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Type of security ('non-derivative' or 'derivative').",
                }),
              ),
              shares_owned_following_transaction: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Total shares beneficially owned after the transaction.',
                }),
              ),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
                }),
              ),
              transaction_acquired_disposed: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Whether shares were acquired ('A') or disposed of ('D').",
                }),
              ),
              transaction_code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SEC transaction code indicating the type of transaction (e.g., 'P' for purchase, 'S' for sale, 'A' for grant/award, 'M' for exercise/conversion).",
                }),
              ),
              transaction_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'Date of the transaction (formatted as YYYY-MM-DD).' }),
              ),
              transaction_price_per_share: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Price per share of the transaction in USD.',
                }),
              ),
              transaction_shares: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of shares involved in the transaction.',
                }),
              ),
              transaction_timeliness: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Timeliness of the filing: 'O' (on time) or 'L' (late).",
                }),
              ),
              transaction_value: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported.',
                }),
              ),
              underlying_security_shares: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of underlying shares for derivative transactions.',
                }),
              ),
              underlying_security_title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Title of the underlying security for derivative transactions.',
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
  getStocksFilingsVXForm5: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issuer_cik: Schema.optionalKey(Schema.String),
          'issuer_cik.any_of': Schema.optionalKey(Schema.String),
          owner_cik: Schema.optionalKey(Schema.String),
          'owner_cik.any_of': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          form_type: Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          transaction_code: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('filing_date.desc'))),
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
              accession_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
                }),
              ),
              aff_10b5_one: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the filing indicates a transaction made pursuant to a Rule 10b5-1 trading plan. Filing-level; null on filings before the checkbox was introduced (2023).',
                }),
              ),
              date_of_original_submission: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date of the original filing submission for amendment filings (5/A). Null for standard filings (formatted as YYYY-MM-DD).',
                }),
              ),
              deemed_execution_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
                }),
              ),
              direct_or_indirect: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Whether ownership is direct ('D') or indirect ('I').",
                }),
              ),
              equity_swap_involved: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether an equity swap was involved in the transaction.',
                }),
              ),
              exercise_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                }),
              ),
              exercise_price: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Exercise or conversion price of derivative securities in USD.',
                }),
              ),
              expiration_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Direct URL to the filing on the SEC EDGAR website.',
                }),
              ),
              footnotes: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    description: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                  }),
                ).annotate({
                  description:
                    'List of footnotes from the filing that are relevant to this row, each with an id and description.',
                }),
              ),
              form3_holdings_reported: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the filing reports holdings that should have been reported on a Form 3. Filing-level, repeated on every row of the filing. Null if not stated.',
                }),
              ),
              form4_transactions_reported: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the filing reports transactions that should have been reported on a Form 4. Filing-level, repeated on every row of the filing. Null if not stated.',
                }),
              ),
              form_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "SEC form type ('5' for standard filing, '5/A' for amendments).",
                }),
              ),
              is_director: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the reporting owner is a director of the issuer.',
                }),
              ),
              is_officer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the reporting owner is an officer of the issuer.',
                }),
              ),
              is_other: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner has another relationship with the issuer.',
                }),
              ),
              is_ten_percent_owner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner holds 10% or more of a class of equity securities.',
                }),
              ),
              issuer_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                }),
              ),
              issuer_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the issuer company as reported in the filing.',
                }),
              ),
              nature_of_ownership: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
                }),
              ),
              not_subject_to_section_16: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the reporting owner is no longer subject to Section 16 of the Securities Exchange Act.',
                }),
              ),
              officer_title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Title of the officer, if the reporting owner is an officer.',
                }),
              ),
              owner_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                }),
              ),
              owner_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the reporting owner (individual or entity).',
                }),
              ),
              period_of_report: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'End of the fiscal year the filing covers (formatted as YYYY-MM-DD).',
                }),
              ),
              record_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Type of record in the filing ('transaction' or 'holding').",
                }),
              ),
              remarks: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Additional remarks included in the filing.',
                }),
              ),
              security_title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
                }),
              ),
              security_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Type of security ('non_derivative' or 'derivative').",
                }),
              ),
              shares_owned_following_transaction: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total shares beneficially owned after the transaction, or currently held for holdings.',
                }),
              ),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
                }),
              ),
              transaction_acquired_disposed: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Whether shares were acquired ('A') or disposed of ('D').",
                }),
              ),
              transaction_code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SEC transaction code indicating the type of transaction (e.g., 'G' for gift, 'J' for other acquisition or disposition, 'A' for grant/award, 'S' for sale). Null for holdings.",
                }),
              ),
              transaction_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date of the transaction, formatted as YYYY-MM-DD. Null for holdings.',
                }),
              ),
              transaction_form_type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Form the transaction belongs to: '5' for a Form 5 transaction, or '4' for a Form 4 transaction reported late on this Form 5. Null for holdings.",
                }),
              ),
              transaction_price_per_share: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Price per share of the transaction in USD.',
                }),
              ),
              transaction_shares: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of shares involved in the transaction.',
                }),
              ),
              transaction_timeliness: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timeliness of the transaction: 'E' (early), 'L' (late), or 'O' (on time, or not stated). Always 'O' for holdings.",
                }),
              ),
              transaction_value: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported, and for holdings.',
                }),
              ),
              underlying_security_shares: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of underlying shares for derivative securities.',
                }),
              ),
              underlying_security_title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Title of the underlying security for derivative securities.',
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
  getStocksFilingsVXIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          form_type: Schema.optionalKey(Schema.String),
          'form_type.any_of': Schema.optionalKey(Schema.String),
          'form_type.gt': Schema.optionalKey(Schema.String),
          'form_type.gte': Schema.optionalKey(Schema.String),
          'form_type.lt': Schema.optionalKey(Schema.String),
          'form_type.lte': Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('filing_date.desc'))),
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
              accession_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SEC accession number uniquely identifying the filing (e.g., '0000320193-24-000123').",
                }),
              ),
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SEC Central Index Key (CIK) identifying the filing entity.',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              filing_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Direct URL to the filing on the SEC EDGAR website.',
                }),
              ),
              form_type: Schema.optionalKey(
                Schema.String.annotate({
                  description: "SEC form type (e.g., '10-K', '10-Q', '8-K', 'S-1', '4', etc.).",
                }),
              ),
              issuer_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the company or entity that submitted the filing.',
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Stock ticker symbol for the filing entity, if available.',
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
  getStocksFilingsVXRiskFactors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.any_of': Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('filing_date.desc'))),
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
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SEC Central Index Key (10 digits, zero-padded).',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                }),
              ),
              primary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Top-level risk category' }),
              ),
              secondary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Mid-level risk category' }),
              ),
              supporting_text: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Snippet of text to support the given label',
                }),
              ),
              tertiary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Most specific risk classification' }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'Stock ticker symbol for the company.' }),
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
  getStocksFinancialsV1BalanceSheets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          period_end: Schema.optionalKey(Schema.String),
          'period_end.gt': Schema.optionalKey(Schema.String),
          'period_end.gte': Schema.optionalKey(Schema.String),
          'period_end.lt': Schema.optionalKey(Schema.String),
          'period_end.lte': Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          fiscal_year: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.gt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.gte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.lt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.lte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          fiscal_quarter: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.gt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.gte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.lt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.lte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          timeframe: Schema.optionalKey(Schema.String),
          'timeframe.any_of': Schema.optionalKey(Schema.String),
          'timeframe.gt': Schema.optionalKey(Schema.String),
          'timeframe.gte': Schema.optionalKey(Schema.String),
          'timeframe.lt': Schema.optionalKey(Schema.String),
          'timeframe.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('period_end.asc'))),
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
              accounts_payable: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Amounts owed to suppliers and vendors for goods and services purchased on credit.',
                }),
              ),
              accrued_and_other_current_liabilities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Current liabilities not classified elsewhere, including accrued expenses, taxes payable, and other obligations due within one year.',
                }),
              ),
              accumulated_other_comprehensive_income: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cumulative gains and losses that bypass the income statement, including foreign currency translation adjustments and unrealized gains/losses on securities.',
                }),
              ),
              additional_paid_in_capital: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Amount received from shareholders in excess of the par or stated value of shares issued.',
                }),
              ),
              cash_and_equivalents: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash on hand and short-term, highly liquid investments that are readily convertible to known amounts of cash.',
                }),
              ),
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company's CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
                }),
              ),
              commitments_and_contingencies: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Disclosed amount related to contractual commitments and potential liabilities that may arise from uncertain future events.',
                }),
              ),
              common_stock: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Par or stated value of common shares outstanding representing basic ownership in the company.',
                }),
              ),
              debt_current: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Short-term borrowings and the current portion of long-term debt due within one year.',
                }),
              ),
              deferred_revenue_current: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Customer payments received in advance for goods or services to be delivered within one year.',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
                }),
              ),
              fiscal_quarter: Schema.optionalKey(
                Schema.Union([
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
                      'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
                  }),
              ),
              fiscal_year: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'The fiscal year for the reporting period.' }),
              ),
              goodwill: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Intangible asset representing the excess of purchase price over fair value of net assets acquired in business combinations.',
                }),
              ),
              intangible_assets_net: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Intangible assets other than goodwill, including patents, trademarks, and customer relationships, net of accumulated amortization.',
                }),
              ),
              inventories: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Raw materials, work-in-process, and finished goods held for sale in the ordinary course of business.',
                }),
              ),
              long_term_debt_and_capital_lease_obligations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Long-term borrowings and capital lease obligations with maturities greater than one year.',
                }),
              ),
              noncontrolling_interest: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Equity in consolidated subsidiaries not owned by the parent company, representing minority shareholders' ownership.",
                }),
              ),
              other_assets: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Non-current assets not classified elsewhere, including long-term investments, deferred tax assets, and other long-term assets.',
                }),
              ),
              other_current_assets: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Current assets not classified elsewhere, including prepaid expenses, taxes receivable, and other assets expected to be converted to cash within one year.',
                }),
              ),
              other_equity: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Equity components not classified elsewhere in shareholders' equity.",
                }),
              ),
              other_noncurrent_liabilities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Non-current liabilities not classified elsewhere, including deferred tax liabilities, pension obligations, and other long-term liabilities.',
                }),
              ),
              period_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The last date of the reporting period, representing the specific point in time when the balance sheet snapshot was taken.',
                }),
              ),
              preferred_stock: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Par or stated value of preferred shares outstanding with preferential rights over common stock.',
                }),
              ),
              property_plant_equipment_net: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Tangible fixed assets used in operations, reported net of accumulated depreciation.',
                }),
              ),
              receivables: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Amounts owed to the company by customers and other parties, primarily accounts receivable, net of allowances for doubtful accounts.',
                }),
              ),
              retained_earnings_deficit: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cumulative net income earned by the company less dividends paid to shareholders since inception.',
                }),
              ),
              short_term_investments: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Marketable securities and other investments with maturities of one year or less that are not classified as cash equivalents.',
                }),
              ),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
                }),
              ),
              timeframe: Schema.String.annotate({
                description:
                  'The reporting period type. Possible values include: quarterly, annual.',
              }),
              total_assets: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Sum of all current and non-current assets representing everything the company owns or controls.',
                }),
              ),
              total_current_assets: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Sum of all current assets expected to be converted to cash, sold, or consumed within one year.',
                }),
              ),
              total_current_liabilities: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Sum of all liabilities expected to be settled within one year.',
                }),
              ),
              total_equity: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Sum of all equity components representing shareholders' total ownership interest in the company.",
                }),
              ),
              total_equity_attributable_to_parent: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Total shareholders' equity attributable to the parent company, excluding noncontrolling interests.",
                }),
              ),
              total_liabilities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Sum of all current and non-current liabilities representing everything the company owes.',
                }),
              ),
              total_liabilities_and_equity: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Sum of total liabilities and total equity, which should equal total assets per the fundamental accounting equation.',
                }),
              ),
              treasury_stock: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Cost of the company's own shares that have been repurchased and are held in treasury, typically reported as a negative value.",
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
  getStocksFinancialsV1CashFlowStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          period_end: Schema.optionalKey(Schema.String),
          'period_end.gt': Schema.optionalKey(Schema.String),
          'period_end.gte': Schema.optionalKey(Schema.String),
          'period_end.lt': Schema.optionalKey(Schema.String),
          'period_end.lte': Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          fiscal_year: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.gt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.gte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.lt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.lte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          fiscal_quarter: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.gt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.gte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.lt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.lte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          timeframe: Schema.optionalKey(Schema.String),
          'timeframe.any_of': Schema.optionalKey(Schema.String),
          'timeframe.gt': Schema.optionalKey(Schema.String),
          'timeframe.gte': Schema.optionalKey(Schema.String),
          'timeframe.lt': Schema.optionalKey(Schema.String),
          'timeframe.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('period_end.asc'))),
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
              cash_from_operating_activities_continuing_operations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash generated from continuing business operations before discontinued operations.',
                }),
              ),
              change_in_cash_and_equivalents: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Net change in cash and cash equivalents during the period, representing the sum of operating, investing, and financing cash flows plus currency effects.',
                }),
              ),
              change_in_other_operating_assets_and_liabilities_net: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Net change in working capital components including accounts receivable, inventory, accounts payable, and other operating items.',
                }),
              ),
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
                }),
              ),
              depreciation_depletion_and_amortization: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Non-cash charges for the reduction in value of tangible and intangible assets over time.',
                }),
              ),
              dividends: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash payments to shareholders in the form of dividends, typically reported as negative values.',
                }),
              ),
              effect_of_currency_exchange_rate: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Impact of foreign exchange rate changes on cash and cash equivalents denominated in foreign currencies.',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
                }),
              ),
              fiscal_quarter: Schema.optionalKey(
                Schema.Union([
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
                      'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
                  }),
              ),
              fiscal_year: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'The fiscal year for the reporting period.' }),
              ),
              income_loss_from_discontinued_operations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'After-tax income or loss from business operations that have been discontinued.',
                }),
              ),
              long_term_debt_issuances_repayments: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Net cash flows from issuing or repaying long-term debt obligations.',
                }),
              ),
              net_cash_from_financing_activities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total cash generated or used by financing activities, including debt issuance, debt repayment, dividends, and share transactions.',
                }),
              ),
              net_cash_from_financing_activities_continuing_operations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash flows from financing activities of continuing operations before discontinued operations.',
                }),
              ),
              net_cash_from_financing_activities_discontinued_operations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash flows from financing activities of discontinued business segments.',
                }),
              ),
              net_cash_from_investing_activities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total cash generated or used by investing activities, including capital expenditures, acquisitions, and asset sales.',
                }),
              ),
              net_cash_from_investing_activities_continuing_operations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash flows from investing activities of continuing operations before discontinued operations.',
                }),
              ),
              net_cash_from_investing_activities_discontinued_operations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash flows from investing activities of discontinued business segments.',
                }),
              ),
              net_cash_from_operating_activities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total cash generated or used by operating activities, representing cash flow from core business operations.',
                }),
              ),
              net_cash_from_operating_activities_discontinued_operations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash flows from operating activities of discontinued business segments.',
                }),
              ),
              net_income: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Net income used as the starting point for operating cash flow calculations.',
                }),
              ),
              noncontrolling_interests: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash flows related to minority shareholders in consolidated subsidiaries.',
                }),
              ),
              other_cash_adjustments: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Other miscellaneous adjustments to cash flows not classified elsewhere.',
                }),
              ),
              other_financing_activities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash flows from financing activities not classified elsewhere, including share repurchases and other equity transactions.',
                }),
              ),
              other_investing_activities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash flows from investing activities not classified elsewhere, including acquisitions, divestitures, and investments.',
                }),
              ),
              other_operating_activities: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Other adjustments to reconcile net income to operating cash flow not classified elsewhere.',
                }),
              ),
              period_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'The last date of the reporting period (formatted as YYYY-MM-DD).',
                }),
              ),
              purchase_of_property_plant_and_equipment: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash outflows for capital expenditures on fixed assets, typically reported as negative values.',
                }),
              ),
              sale_of_property_plant_and_equipment: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash inflows from disposing of fixed assets, typically reported as positive values.',
                }),
              ),
              short_term_debt_issuances_repayments: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Net cash flows from issuing or repaying short-term debt obligations.',
                }),
              ),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
                }),
              ),
              timeframe: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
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
  getStocksFinancialsV1IncomeStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          period_end: Schema.optionalKey(Schema.String),
          'period_end.gt': Schema.optionalKey(Schema.String),
          'period_end.gte': Schema.optionalKey(Schema.String),
          'period_end.lt': Schema.optionalKey(Schema.String),
          'period_end.lte': Schema.optionalKey(Schema.String),
          filing_date: Schema.optionalKey(Schema.String),
          'filing_date.gt': Schema.optionalKey(Schema.String),
          'filing_date.gte': Schema.optionalKey(Schema.String),
          'filing_date.lt': Schema.optionalKey(Schema.String),
          'filing_date.lte': Schema.optionalKey(Schema.String),
          fiscal_year: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.gt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.gte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.lt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_year.lte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          fiscal_quarter: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.gt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.gte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.lt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'fiscal_quarter.lte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          timeframe: Schema.optionalKey(Schema.String),
          'timeframe.any_of': Schema.optionalKey(Schema.String),
          'timeframe.gt': Schema.optionalKey(Schema.String),
          'timeframe.gte': Schema.optionalKey(Schema.String),
          'timeframe.lt': Schema.optionalKey(Schema.String),
          'timeframe.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('period_end.asc'))),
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
              basic_earnings_per_share: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Earnings per share calculated using the weighted average number of basic shares outstanding. For TTM records, recalculated as TTM net income divided by average basic shares outstanding over the four quarters.',
                }),
              ),
              basic_shares_outstanding: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Weighted average number of common shares outstanding during the period, used in basic EPS calculation. For TTM records, represents the average over the four most recent quarters.',
                }),
              ),
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
                }),
              ),
              consolidated_net_income_loss: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total net income or loss for the consolidated entity including all subsidiaries.',
                }),
              ),
              cost_of_revenue: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Direct costs attributable to the production of goods or services sold, also known as cost of goods sold (COGS).',
                }),
              ),
              depreciation_depletion_amortization: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Non-cash expenses representing the allocation of asset costs over their useful lives.',
                }),
              ),
              diluted_earnings_per_share: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Earnings per share calculated using diluted shares outstanding, including the effect of potentially dilutive securities. For TTM records, recalculated as TTM net income divided by average diluted shares outstanding over the four quarters.',
                }),
              ),
              diluted_shares_outstanding: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Weighted average number of shares outstanding including the dilutive effect of stock options, warrants, and convertible securities. For TTM records, represents the average over the four most recent quarters.',
                }),
              ),
              discontinued_operations: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'After-tax results from business segments that have been or will be disposed of.',
                }),
              ),
              ebitda: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Earnings before interest, taxes, depreciation, and amortization, a measure of operating performance.',
                }),
              ),
              equity_in_affiliates: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "The company's share of income or losses from equity method investments in affiliated companies.",
                }),
              ),
              extraordinary_items: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Unusual and infrequent gains or losses that are both unusual in nature and infrequent in occurrence.',
                }),
              ),
              filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
                }),
              ),
              fiscal_quarter: Schema.optionalKey(
                Schema.Union([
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
                      'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
                  }),
              ),
              fiscal_year: Schema.optionalKey(
                Schema.Union([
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
                  .annotate({ description: 'The fiscal year for the reporting period.' }),
              ),
              gross_profit: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Revenue minus cost of revenue, representing profit before operating expenses.',
                }),
              ),
              income_before_income_taxes: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Pre-tax income calculated as operating income plus total other income/expense.',
                }),
              ),
              income_taxes: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Income tax expense or benefit for the period.',
                }),
              ),
              interest_expense: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cost of borrowed funds, including interest on debt and other financing obligations.',
                }),
              ),
              interest_income: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Income earned from interest-bearing investments and cash equivalents.',
                }),
              ),
              net_income_loss_attributable_common_shareholders: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Net income or loss available to common shareholders after preferred dividends and noncontrolling interests.',
                }),
              ),
              noncontrolling_interest: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The portion of net income attributable to minority shareholders in consolidated subsidiaries.',
                }),
              ),
              operating_income: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Income from operations calculated as gross profit minus total operating expenses, excluding non-operating items.',
                }),
              ),
              other_income_expense: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Non-operating income and expenses not related to the company's core business operations.",
                }),
              ),
              other_operating_expenses: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Operating expenses not classified in the main expense categories.',
                }),
              ),
              period_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'The last date of the reporting period (formatted as YYYY-MM-DD).',
                }),
              ),
              preferred_stock_dividends_declared: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Dividends declared on preferred stock during the period.',
                }),
              ),
              research_development: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Expenses incurred for research and development activities to create new products or improve existing ones.',
                }),
              ),
              revenue: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Total revenue or net sales for the period, representing the company's gross income from operations.",
                }),
              ),
              selling_general_administrative: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Expenses related to selling products and general administrative costs not directly tied to production.',
                }),
              ),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
                }),
              ),
              timeframe: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
                }),
              ),
              total_operating_expenses: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Sum of all operating expenses including cost of revenue, SG&A, R&D, depreciation, and other operating expenses.',
                }),
              ),
              total_other_income_expense: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Net total of all non-operating income and expenses including interest income, interest expense, and other items.',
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
  getStocksFinancialsV1Ratios: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          cik: Schema.optionalKey(Schema.String),
          'cik.any_of': Schema.optionalKey(Schema.String),
          'cik.gt': Schema.optionalKey(Schema.String),
          'cik.gte': Schema.optionalKey(Schema.String),
          'cik.lt': Schema.optionalKey(Schema.String),
          'cik.lte': Schema.optionalKey(Schema.String),
          price: Schema.optionalKey(Schema.Number),
          'price.gt': Schema.optionalKey(Schema.Number),
          'price.gte': Schema.optionalKey(Schema.Number),
          'price.lt': Schema.optionalKey(Schema.Number),
          'price.lte': Schema.optionalKey(Schema.Number),
          average_volume: Schema.optionalKey(Schema.Number),
          'average_volume.gt': Schema.optionalKey(Schema.Number),
          'average_volume.gte': Schema.optionalKey(Schema.Number),
          'average_volume.lt': Schema.optionalKey(Schema.Number),
          'average_volume.lte': Schema.optionalKey(Schema.Number),
          market_cap: Schema.optionalKey(Schema.Number),
          'market_cap.gt': Schema.optionalKey(Schema.Number),
          'market_cap.gte': Schema.optionalKey(Schema.Number),
          'market_cap.lt': Schema.optionalKey(Schema.Number),
          'market_cap.lte': Schema.optionalKey(Schema.Number),
          earnings_per_share: Schema.optionalKey(Schema.Number),
          'earnings_per_share.gt': Schema.optionalKey(Schema.Number),
          'earnings_per_share.gte': Schema.optionalKey(Schema.Number),
          'earnings_per_share.lt': Schema.optionalKey(Schema.Number),
          'earnings_per_share.lte': Schema.optionalKey(Schema.Number),
          price_to_earnings: Schema.optionalKey(Schema.Number),
          'price_to_earnings.gt': Schema.optionalKey(Schema.Number),
          'price_to_earnings.gte': Schema.optionalKey(Schema.Number),
          'price_to_earnings.lt': Schema.optionalKey(Schema.Number),
          'price_to_earnings.lte': Schema.optionalKey(Schema.Number),
          price_to_book: Schema.optionalKey(Schema.Number),
          'price_to_book.gt': Schema.optionalKey(Schema.Number),
          'price_to_book.gte': Schema.optionalKey(Schema.Number),
          'price_to_book.lt': Schema.optionalKey(Schema.Number),
          'price_to_book.lte': Schema.optionalKey(Schema.Number),
          price_to_sales: Schema.optionalKey(Schema.Number),
          'price_to_sales.gt': Schema.optionalKey(Schema.Number),
          'price_to_sales.gte': Schema.optionalKey(Schema.Number),
          'price_to_sales.lt': Schema.optionalKey(Schema.Number),
          'price_to_sales.lte': Schema.optionalKey(Schema.Number),
          price_to_cash_flow: Schema.optionalKey(Schema.Number),
          'price_to_cash_flow.gt': Schema.optionalKey(Schema.Number),
          'price_to_cash_flow.gte': Schema.optionalKey(Schema.Number),
          'price_to_cash_flow.lt': Schema.optionalKey(Schema.Number),
          'price_to_cash_flow.lte': Schema.optionalKey(Schema.Number),
          price_to_free_cash_flow: Schema.optionalKey(Schema.Number),
          'price_to_free_cash_flow.gt': Schema.optionalKey(Schema.Number),
          'price_to_free_cash_flow.gte': Schema.optionalKey(Schema.Number),
          'price_to_free_cash_flow.lt': Schema.optionalKey(Schema.Number),
          'price_to_free_cash_flow.lte': Schema.optionalKey(Schema.Number),
          dividend_yield: Schema.optionalKey(Schema.Number),
          'dividend_yield.gt': Schema.optionalKey(Schema.Number),
          'dividend_yield.gte': Schema.optionalKey(Schema.Number),
          'dividend_yield.lt': Schema.optionalKey(Schema.Number),
          'dividend_yield.lte': Schema.optionalKey(Schema.Number),
          return_on_assets: Schema.optionalKey(Schema.Number),
          'return_on_assets.gt': Schema.optionalKey(Schema.Number),
          'return_on_assets.gte': Schema.optionalKey(Schema.Number),
          'return_on_assets.lt': Schema.optionalKey(Schema.Number),
          'return_on_assets.lte': Schema.optionalKey(Schema.Number),
          return_on_equity: Schema.optionalKey(Schema.Number),
          'return_on_equity.gt': Schema.optionalKey(Schema.Number),
          'return_on_equity.gte': Schema.optionalKey(Schema.Number),
          'return_on_equity.lt': Schema.optionalKey(Schema.Number),
          'return_on_equity.lte': Schema.optionalKey(Schema.Number),
          debt_to_equity: Schema.optionalKey(Schema.Number),
          'debt_to_equity.gt': Schema.optionalKey(Schema.Number),
          'debt_to_equity.gte': Schema.optionalKey(Schema.Number),
          'debt_to_equity.lt': Schema.optionalKey(Schema.Number),
          'debt_to_equity.lte': Schema.optionalKey(Schema.Number),
          current: Schema.optionalKey(Schema.Number),
          'current.gt': Schema.optionalKey(Schema.Number),
          'current.gte': Schema.optionalKey(Schema.Number),
          'current.lt': Schema.optionalKey(Schema.Number),
          'current.lte': Schema.optionalKey(Schema.Number),
          quick: Schema.optionalKey(Schema.Number),
          'quick.gt': Schema.optionalKey(Schema.Number),
          'quick.gte': Schema.optionalKey(Schema.Number),
          'quick.lt': Schema.optionalKey(Schema.Number),
          'quick.lte': Schema.optionalKey(Schema.Number),
          cash: Schema.optionalKey(Schema.Number),
          'cash.gt': Schema.optionalKey(Schema.Number),
          'cash.gte': Schema.optionalKey(Schema.Number),
          'cash.lt': Schema.optionalKey(Schema.Number),
          'cash.lte': Schema.optionalKey(Schema.Number),
          ev_to_sales: Schema.optionalKey(Schema.Number),
          'ev_to_sales.gt': Schema.optionalKey(Schema.Number),
          'ev_to_sales.gte': Schema.optionalKey(Schema.Number),
          'ev_to_sales.lt': Schema.optionalKey(Schema.Number),
          'ev_to_sales.lte': Schema.optionalKey(Schema.Number),
          ev_to_ebitda: Schema.optionalKey(Schema.Number),
          'ev_to_ebitda.gt': Schema.optionalKey(Schema.Number),
          'ev_to_ebitda.gte': Schema.optionalKey(Schema.Number),
          'ev_to_ebitda.lt': Schema.optionalKey(Schema.Number),
          'ev_to_ebitda.lte': Schema.optionalKey(Schema.Number),
          enterprise_value: Schema.optionalKey(Schema.Number),
          'enterprise_value.gt': Schema.optionalKey(Schema.Number),
          'enterprise_value.gte': Schema.optionalKey(Schema.Number),
          'enterprise_value.lt': Schema.optionalKey(Schema.Number),
          'enterprise_value.lte': Schema.optionalKey(Schema.Number),
          free_cash_flow: Schema.optionalKey(Schema.Number),
          'free_cash_flow.gt': Schema.optionalKey(Schema.Number),
          'free_cash_flow.gte': Schema.optionalKey(Schema.Number),
          'free_cash_flow.lt': Schema.optionalKey(Schema.Number),
          'free_cash_flow.lte': Schema.optionalKey(Schema.Number),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ticker.asc'))),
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
              average_volume: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Average trading volume over the last 30 trading days, providing context for liquidity.',
                }),
              ),
              cash: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash ratio, calculated as cash and cash equivalents divided by current liabilities, measuring the most liquid form of liquidity coverage.',
                }),
              ),
              cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Central Index Key (CIK) number assigned by the SEC to identify the company.',
                }),
              ),
              current: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Current ratio, calculated as total current assets divided by total current liabilities, measuring short-term liquidity.',
                }),
              ),
              date: Schema.String.annotate({
                description:
                  'Date for which the ratios are calculated, representing the trading date with available price data.',
              }),
              debt_to_equity: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Debt-to-equity ratio, calculated as total debt (current debt plus long-term debt) divided by total shareholders' equity, measuring financial leverage.",
                }),
              ),
              dividend_yield: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Dividend yield, calculated as annual dividends per share divided by stock price, measuring the income return on investment.',
                }),
              ),
              earnings_per_share: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Earnings per share, calculated as trailing twelve months (TTM) net income available to common shareholders divided by point-in-time shares outstanding as of the price date, assuming all shares of other share classes are converted to this share class. This is not weighted average basic or diluted shares outstanding, so this value will not match the reported basic or diluted EPS on the income statements endpoint.',
                }),
              ),
              enterprise_value: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Enterprise value, calculated as market capitalization plus total debt minus cash and cash equivalents, representing total company value.',
                }),
              ),
              ev_to_ebitda: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Enterprise value to EBITDA ratio, calculated as enterprise value divided by EBITDA, measuring company valuation relative to earnings before interest, taxes, depreciation, and amortization.',
                }),
              ),
              ev_to_sales: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Enterprise value to sales ratio, calculated as enterprise value divided by revenue, measuring company valuation relative to sales.',
                }),
              ),
              free_cash_flow: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Free cash flow, calculated as operating cash flow minus capital expenditures (purchase of property, plant, and equipment).',
                }),
              ),
              market_cap: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Market capitalization, calculated as stock price multiplied by total shares outstanding.',
                }),
              ),
              price: Schema.Number.annotate({
                description:
                  'Stock price used in ratio calculations, typically the closing price for the given date.',
              }),
              price_to_book: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Price-to-book ratio, calculated as stock price divided by book value per share, comparing market value to book value.',
                }),
              ),
              price_to_cash_flow: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Price-to-cash-flow ratio, calculated as stock price divided by operating cash flow per share. Only calculated when operating cash flow per share is positive.',
                }),
              ),
              price_to_earnings: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Price-to-earnings ratio, calculated as stock price divided by earnings per share. Only calculated when earnings per share is positive.',
                }),
              ),
              price_to_free_cash_flow: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Price-to-free-cash-flow ratio, calculated as stock price divided by free cash flow per share. Only calculated when free cash flow per share is positive.',
                }),
              ),
              price_to_sales: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Price-to-sales ratio, calculated as stock price divided by revenue per share, measuring valuation relative to sales.',
                }),
              ),
              quick: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Quick ratio (acid-test ratio), calculated as (current assets minus inventories) divided by current liabilities, measuring immediate liquidity.',
                }),
              ),
              return_on_assets: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Return on assets ratio, calculated as net income divided by total assets, measuring how efficiently a company uses its assets to generate profit.',
                }),
              ),
              return_on_equity: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Return on equity ratio, calculated as net income divided by total shareholders' equity, measuring profitability relative to shareholders' equity.",
                }),
              ),
              ticker: Schema.String.annotate({
                description: 'Stock ticker symbol for the company.',
              }),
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
  getStocksInsidersVXActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          issuer_cik: Schema.optionalKey(Schema.String),
          'issuer_cik.any_of': Schema.optionalKey(Schema.String),
          transaction_date: Schema.optionalKey(Schema.String),
          'transaction_date.gt': Schema.optionalKey(Schema.String),
          'transaction_date.gte': Schema.optionalKey(Schema.String),
          'transaction_date.lt': Schema.optionalKey(Schema.String),
          'transaction_date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('transaction_date.desc')),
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
              issuer_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                }),
              ),
              issuer_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the issuer company as reported in the filings.',
                }),
              ),
              last_filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Filing date of the latest filing that reported one of these transactions (formatted as YYYY-MM-DD). Transactions are usually filed within two business days.',
                }),
              ),
              net_shares: Schema.Number.annotate({
                description: 'Shares purchased minus shares sold.',
              }),
              net_value: Schema.Number.annotate({
                description: 'Value purchased minus value sold in USD.',
              }),
              planned_purchase_value: Schema.Number.annotate({
                description:
                  'Value of shares purchased under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
              }),
              planned_sale_value: Schema.Number.annotate({
                description:
                  'Value of shares sold under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
              }),
              purchase_count: Schema.Union([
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
                .annotate({ description: 'Number of open-market purchase transactions.' }),
              purchase_shares: Schema.Number.annotate({ description: 'Shares purchased.' }),
              purchase_value: Schema.Number.annotate({
                description: 'Value of shares purchased in USD.',
              }),
              purchaser_count: Schema.Union([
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
                .annotate({ description: 'Number of distinct insiders who purchased.' }),
              sale_count: Schema.Union([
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
                .annotate({ description: 'Number of open-market sale transactions.' }),
              sale_shares: Schema.Number.annotate({ description: 'Shares sold.' }),
              sale_value: Schema.Number.annotate({ description: 'Value of shares sold in USD.' }),
              seller_count: Schema.Union([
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
                .annotate({ description: 'Number of distinct insiders who sold.' }),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Ticker symbols of the issuer as of the transaction date. Multiple symbols may indicate different share classes; the totals cover the issuer, not each ticker.',
                }),
              ),
              transaction_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'Date of the transactions (formatted as YYYY-MM-DD).' }),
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
  getStocksInsidersVXHoldings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
          issuer_cik: Schema.optionalKey(Schema.String),
          'issuer_cik.any_of': Schema.optionalKey(Schema.String),
          owner_cik: Schema.optionalKey(Schema.String),
          'owner_cik.any_of': Schema.optionalKey(Schema.String),
          last_filing_date: Schema.optionalKey(Schema.String),
          'last_filing_date.gt': Schema.optionalKey(Schema.String),
          'last_filing_date.gte': Schema.optionalKey(Schema.String),
          'last_filing_date.lt': Schema.optionalKey(Schema.String),
          'last_filing_date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('last_filing_date.desc')),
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
              filing_count: Schema.Union([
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
                  description: 'Number of Form 3, 4, and 5 filings by the owner for this issuer.',
                }),
              first_filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    "Date of the owner's first Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD). Filings begin in 2003.",
                }),
              ),
              issuer_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                }),
              ),
              issuer_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the issuer company as reported in the most recent filing.',
                }),
              ),
              last_filing_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    "Date of the owner's most recent Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD).",
                }),
              ),
              officer_title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Title of the officer in the most recent filing, if the reporting owner is an officer.',
                }),
              ),
              oldest_position_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Earliest as_of_date among the summed positions (formatted as YYYY-MM-DD). A date far behind last_filing_date means at least one position has not been restated recently and may be stale.',
                }),
              ),
              owner_cik: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SEC Central Index Key of the reporting owner (10 digits, zero-padded). Stable across issuers and years; use it to follow a person through the Form 3, 4, and 5 endpoints.',
                }),
              ),
              owner_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Name of the reporting owner (individual or entity) as reported in the most recent filing.',
                }),
              ),
              ownership_pct: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "shares_owned as a percentage of the issuer's shares outstanding (largest share class) as of last_filing_date. Absent when shares outstanding is not available for the issuer.",
                }),
              ),
              position_count: Schema.optionalKey(
                Schema.Union([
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
                      'Number of positions summed into shares_owned: one for direct holdings plus one per indirect vehicle.',
                  }),
              ),
              roles: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Relationships of the reporting owner to the issuer in the most recent filing. Possible values: director, officer, ten_percent_owner, other.',
                }),
              ),
              shares_owned: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Shares of the issuer's non-derivative securities the owner holds: the sum of the latest reported balance of each position (direct, and each indirect vehicle) across their Form 3, 4, and 5 filings. As filed, not adjusted for splits. Unexercised options and other derivative securities are not included. Absent when the owner has never reported a share balance.",
                }),
              ),
              shares_owned_direct: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "Shares held directly, in the owner's own name.",
                }),
              ),
              shares_owned_indirect: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Shares held indirectly through trusts, LLCs, family members, and other vehicles.',
                }),
              ),
              tickers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "Ticker symbols of the issuer as of the owner's most recent filing. Multiple symbols may indicate different share classes.",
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
  getStocksTaxonomiesVXDisclosures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxonomy: Schema.optionalKey(Schema.String),
          'taxonomy.any_of': Schema.optionalKey(Schema.String),
          'taxonomy.gt': Schema.optionalKey(Schema.String),
          'taxonomy.gte': Schema.optionalKey(Schema.String),
          'taxonomy.lt': Schema.optionalKey(Schema.String),
          'taxonomy.lte': Schema.optionalKey(Schema.String),
          primary_category: Schema.optionalKey(Schema.String),
          'primary_category.any_of': Schema.optionalKey(Schema.String),
          'primary_category.gt': Schema.optionalKey(Schema.String),
          'primary_category.gte': Schema.optionalKey(Schema.String),
          'primary_category.lt': Schema.optionalKey(Schema.String),
          'primary_category.lte': Schema.optionalKey(Schema.String),
          secondary_category: Schema.optionalKey(Schema.String),
          'secondary_category.any_of': Schema.optionalKey(Schema.String),
          'secondary_category.gt': Schema.optionalKey(Schema.String),
          'secondary_category.gte': Schema.optionalKey(Schema.String),
          'secondary_category.lt': Schema.optionalKey(Schema.String),
          'secondary_category.lte': Schema.optionalKey(Schema.String),
          tertiary_category: Schema.optionalKey(Schema.String),
          'tertiary_category.any_of': Schema.optionalKey(Schema.String),
          'tertiary_category.gt': Schema.optionalKey(Schema.String),
          'tertiary_category.gte': Schema.optionalKey(Schema.String),
          'tertiary_category.lt': Schema.optionalKey(Schema.String),
          'tertiary_category.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(200))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('taxonomy.desc'))),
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
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Detailed explanation of what the disclosure category covers, including typical examples.',
                }),
              ),
              primary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Top-level disclosure category.' }),
              ),
              secondary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Mid-level disclosure category.' }),
              ),
              taxonomy: Schema.String.annotate({
                description: "Taxonomy version that defines this classification (e.g., '1.0').",
              }),
              tertiary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Most specific disclosure category.' }),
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
  getStocksTaxonomiesVXRiskFactors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxonomy: Schema.optionalKey(Schema.Number),
          'taxonomy.gt': Schema.optionalKey(Schema.Number),
          'taxonomy.gte': Schema.optionalKey(Schema.Number),
          'taxonomy.lt': Schema.optionalKey(Schema.Number),
          'taxonomy.lte': Schema.optionalKey(Schema.Number),
          primary_category: Schema.optionalKey(Schema.String),
          'primary_category.any_of': Schema.optionalKey(Schema.String),
          'primary_category.gt': Schema.optionalKey(Schema.String),
          'primary_category.gte': Schema.optionalKey(Schema.String),
          'primary_category.lt': Schema.optionalKey(Schema.String),
          'primary_category.lte': Schema.optionalKey(Schema.String),
          secondary_category: Schema.optionalKey(Schema.String),
          'secondary_category.any_of': Schema.optionalKey(Schema.String),
          'secondary_category.gt': Schema.optionalKey(Schema.String),
          'secondary_category.gte': Schema.optionalKey(Schema.String),
          'secondary_category.lt': Schema.optionalKey(Schema.String),
          'secondary_category.lte': Schema.optionalKey(Schema.String),
          tertiary_category: Schema.optionalKey(Schema.String),
          'tertiary_category.any_of': Schema.optionalKey(Schema.String),
          'tertiary_category.gt': Schema.optionalKey(Schema.String),
          'tertiary_category.gte': Schema.optionalKey(Schema.String),
          'tertiary_category.lt': Schema.optionalKey(Schema.String),
          'tertiary_category.lte': Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(200))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('taxonomy.desc'))),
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
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Detailed explanation of what this risk category encompasses, including specific examples and potential impacts',
                }),
              ),
              primary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Top-level risk category' }),
              ),
              secondary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Mid-level risk category' }),
              ),
              taxonomy: Schema.Number.annotate({
                description: "Version identifier (e.g., '1.0', '1.1') for the taxonomy",
              }),
              tertiary_category: Schema.optionalKey(
                Schema.String.annotate({ description: 'Most specific risk classification' }),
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
  getStocksV1Dividends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          ex_dividend_date: Schema.optionalKey(Schema.String),
          'ex_dividend_date.gt': Schema.optionalKey(Schema.String),
          'ex_dividend_date.gte': Schema.optionalKey(Schema.String),
          'ex_dividend_date.lt': Schema.optionalKey(Schema.String),
          'ex_dividend_date.lte': Schema.optionalKey(Schema.String),
          frequency: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'frequency.gt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'frequency.gte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'frequency.lt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'frequency.lte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          distribution_type: Schema.optionalKey(
            Schema.Literals(['recurring', 'special', 'supplemental', 'irregular', 'unknown']),
          ),
          'distribution_type.any_of': Schema.optionalKey(
            Schema.Literals(['recurring', 'special', 'supplemental', 'irregular', 'unknown']),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ticker.asc'))),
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
              cash_amount: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Original dividend amount per share in the specified currency',
                }),
              ),
              currency: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency code for the dividend payment (e.g., USD, CAD)',
                }),
              ),
              declaration_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'Date when the company officially announced the dividend',
                }),
              ),
              distribution_type: Schema.String.annotate({
                description:
                  "Classification describing the nature of this dividend's recurrence pattern: recurring (paid on a regular schedule), special (one-time or commemorative), supplemental (extra beyond the regular schedule), irregular (unpredictable or non-recurring), unknown (cannot be classified from available data)",
              }),
              ex_dividend_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'Date when the stock begins trading without the dividend value',
                }),
              ),
              frequency: Schema.optionalKey(
                Schema.Union([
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
                      "How many times per year this dividend is expected to occur. A value of 0 means the distribution is non-recurring or irregular (e.g., special, supplemental, or a one-off dividend). Other possible values include 1 (annual), 2 (semi-annual), 3 (trimester), 4 (quarterly), 12 (monthly), 24 (bi-monthly), 52 (weekly), 104 (bi-weekly), and 365 (daily) depending on the issuer's declared or inferred payout cadence.",
                  }),
              ),
              historical_adjustment_factor: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Cumulative adjustment factor used to offset dividend effects on historical prices. To adjust a historical price for dividends: for a price on date D, find the first dividend whose `ex_dividend_date` is after date D and multiply the price by that dividend's `historical_adjustment_factor`.",
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique identifier for each dividend record',
                }),
              ),
              pay_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'Date when the dividend payment is distributed to shareholders',
                }),
              ),
              record_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when shareholders must be on record to be eligible for the dividend payment',
                }),
              ),
              split_adjusted_cash_amount: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Dividend amount adjusted for stock splits that occurred after the dividend was paid, expressed on a current share basis',
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Stock symbol for the company issuing the dividend',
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
  getStocksV1Exchanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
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
              acronym: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Short acronym or abbreviation (may be null for some venues).',
                }),
              ),
              id: Schema.String.annotate({
                description: 'Numeric identifier for the trading venue or exchange.',
              }),
              locale: Schema.String.annotate({ description: 'Geographic location code.' }),
              mic: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the market (may be empty for some venues).',
                }),
              ),
              name: Schema.String.annotate({
                description:
                  'Full official name of the exchange, trading venue, or reporting facility.',
              }),
              operating_mic: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Operating Market Identifier Code - identifies the specific operating entity or parent organization.',
                }),
              ),
              participant_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Single-character participant identifier used in market data feeds and trade reporting.',
                }),
              ),
              type: Schema.String.annotate({
                description:
                  "Type of trading venue: 'exchange' for stock exchanges, 'TRF' for Trade Reporting Facilities, 'SIP' for Securities Information Processors, 'ORF' for OTC Reporting Facility.",
              }),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Official website URL of the organization operating the venue.',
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
  getStocksV1ShortInterest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          days_to_cover: Schema.optionalKey(Schema.Number),
          'days_to_cover.any_of': Schema.optionalKey(Schema.String),
          'days_to_cover.gt': Schema.optionalKey(Schema.Number),
          'days_to_cover.gte': Schema.optionalKey(Schema.Number),
          'days_to_cover.lt': Schema.optionalKey(Schema.Number),
          'days_to_cover.lte': Schema.optionalKey(Schema.Number),
          settlement_date: Schema.optionalKey(Schema.String),
          'settlement_date.any_of': Schema.optionalKey(Schema.String),
          'settlement_date.gt': Schema.optionalKey(Schema.String),
          'settlement_date.gte': Schema.optionalKey(Schema.String),
          'settlement_date.lt': Schema.optionalKey(Schema.String),
          'settlement_date.lte': Schema.optionalKey(Schema.String),
          avg_daily_volume: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'avg_daily_volume.any_of': Schema.optionalKey(Schema.String),
          'avg_daily_volume.gt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'avg_daily_volume.gte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'avg_daily_volume.lt': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          'avg_daily_volume.lte': Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ticker.asc'))),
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
              avg_daily_volume: Schema.Union([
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
                    'The average daily trading volume for the stock over a specified period, typically used to contextualize short interest.',
                }),
              days_to_cover: Schema.Number.annotate({
                description:
                  'Calculated as short_interest divided by avg_daily_volume, representing the estimated number of days it would take to cover all short positions based on average trading volume.',
              }),
              settlement_date: Schema.String.annotate({
                description:
                  'The date (formatted as YYYY-MM-DD) on which the short interest data is considered settled, typically based on exchange reporting schedules.',
              }),
              short_interest: Schema.optionalKey(
                Schema.Union([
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
                      'The total number of shares that have been sold short but have not yet been covered or closed out.',
                  }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'The primary ticker symbol for the stock.' }),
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
  getStocksV1ShortVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          short_volume_ratio: Schema.optionalKey(Schema.Number),
          'short_volume_ratio.any_of': Schema.optionalKey(Schema.String),
          'short_volume_ratio.gt': Schema.optionalKey(Schema.Number),
          'short_volume_ratio.gte': Schema.optionalKey(Schema.Number),
          'short_volume_ratio.lt': Schema.optionalKey(Schema.Number),
          'short_volume_ratio.lte': Schema.optionalKey(Schema.Number),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ticker.asc'))),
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
              adf_short_volume: Schema.optionalKey(
                Schema.Union([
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
                      'Short volume reported via the Alternative Display Facility (ADF), excluding exempt volume.',
                  }),
              ),
              adf_short_volume_exempt: Schema.optionalKey(
                Schema.Union([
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
                    description: 'Short volume reported via ADF that was marked as exempt.',
                  }),
              ),
              date: Schema.String.annotate({
                description: 'The date of trade activity reported in the format YYYY-MM-DD',
              }),
              exempt_volume: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Portion of short volume that was marked as exempt from regulation SHO.',
                }),
              ),
              nasdaq_carteret_short_volume: Schema.optionalKey(
                Schema.Union([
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
                      "Short volume reported from Nasdaq's Carteret facility, excluding exempt volume.",
                  }),
              ),
              nasdaq_carteret_short_volume_exempt: Schema.optionalKey(
                Schema.Union([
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
                    description: 'Short volume from Nasdaq Carteret that was marked as exempt.',
                  }),
              ),
              nasdaq_chicago_short_volume: Schema.optionalKey(
                Schema.Union([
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
                      "Short volume reported from Nasdaq's Chicago facility, excluding exempt volume.",
                  }),
              ),
              nasdaq_chicago_short_volume_exempt: Schema.optionalKey(
                Schema.Union([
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
                    description: 'Short volume from Nasdaq Chicago that was marked as exempt.',
                  }),
              ),
              non_exempt_volume: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Portion of short volume that was not exempt from regulation SHO (i.e., short_volume - exempt_volume).',
                }),
              ),
              nyse_short_volume: Schema.optionalKey(
                Schema.Union([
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
                      'Short volume reported from NYSE facilities, excluding exempt volume.',
                  }),
              ),
              nyse_short_volume_exempt: Schema.optionalKey(
                Schema.Union([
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
                    description: 'Short volume from NYSE facilities that was marked as exempt.',
                  }),
              ),
              short_volume: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total number of shares sold short across all venues for the ticker on the given date.',
                }),
              ),
              short_volume_ratio: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The percentage of total volume that was sold short. Calculated as (short_volume / total_volume) * 100.',
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'The primary ticker symbol for the stock.' }),
              ),
              total_volume: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total reported volume across all venues for the ticker on the given date.',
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
  getStocksV1Splits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          execution_date: Schema.optionalKey(Schema.String),
          'execution_date.gt': Schema.optionalKey(Schema.String),
          'execution_date.gte': Schema.optionalKey(Schema.String),
          'execution_date.lt': Schema.optionalKey(Schema.String),
          'execution_date.lte': Schema.optionalKey(Schema.String),
          adjustment_type: Schema.optionalKey(
            Schema.Literals(['forward_split', 'reverse_split', 'stock_dividend']),
          ),
          'adjustment_type.any_of': Schema.optionalKey(
            Schema.Literals(['forward_split', 'reverse_split', 'stock_dividend']),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('execution_date.desc')),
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
              adjustment_type: Schema.String.annotate({
                description:
                  'Classification of the share-change event. Possible values include: forward_split (share count increases), reverse_split (share count decreases), stock_dividend (shares issued as a dividend)',
              }),
              execution_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'Date when the stock split takes effect. The adjustment is applied overnight. On the prior trading day, the post-market session is the last session that shows pre-split prices. On the execution date, all trading is already adjusted for the split. This includes the pre-market session.',
                }),
              ),
              historical_adjustment_factor: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cumulative adjustment factor used to offset split effects on historical prices. To adjust a historical price for splits: for a price on date D, find the first split whose `execution_date` is after date D and multiply the unadjusted price by the `historical_adjustment_factor`.',
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique identifier for each stock split event',
                }),
              ),
              split_from: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Denominator of the split ratio (old shares)',
                }),
              ),
              split_to: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Numerator of the split ratio (new shares)',
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Stock symbol for the company that executed the split',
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
  getStocksVXFloat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          free_float_percent: Schema.optionalKey(Schema.Number),
          'free_float_percent.gt': Schema.optionalKey(Schema.Number),
          'free_float_percent.gte': Schema.optionalKey(Schema.Number),
          'free_float_percent.lt': Schema.optionalKey(Schema.Number),
          'free_float_percent.lte': Schema.optionalKey(Schema.Number),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ticker.asc'))),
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
              effective_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'The effective date of the free float measurement.' }),
              ),
              free_float: Schema.optionalKey(
                Schema.Union([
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
                      "Number of shares freely tradable in the market. Free float shares represent the portion of a company's outstanding shares that is freely tradable in the market, excluding any holdings considered strategic, controlling, or long term. This excludes insiders, directors, founders, 5 percent plus shareholders, cross holdings, government stakes except pensions, restricted or locked up shares, employee plans, and any entities with board influence, leaving only shares that are genuinely available for public trading.",
                  }),
              ),
              free_float_percent: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Percentage of total shares outstanding that are available for public trading, rounded to two decimal places.',
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({ description: 'The primary ticker symbol for the stock.' }),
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

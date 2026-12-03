import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStocksDevTradesTicker = os
  .route({
    method: 'GET',
    path: '/stocks/dev/trades/{ticker}',
    tags: ['us_stocks_all'],
    description:
      'Contains individual trade transactions for US stocks, capturing trade execution details including pricing, timing, and exchange information.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      ticker: v.string(),
      sip_timestamp: v.optional(v.string()),
      'sip_timestamp.gt': v.optional(v.string()),
      'sip_timestamp.gte': v.optional(v.string()),
      'sip_timestamp.lt': v.optional(v.string()),
      'sip_timestamp.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'sip_timestamp.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            conditions: v.optional(
              v.pipe(
                v.array(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
                v.description(
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                ),
              ),
            ),
            correction: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The trade correction indicator.'),
              ),
            ),
            exchange: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
                ),
              ),
            ),
            participant_timestamp: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
                ),
              ),
            ),
            price: v.pipe(
              v.number(),
              v.description(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              ),
            ),
            sequence_number: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
              ),
            ),
            sip_timestamp: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            ),
            size: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The size of a trade (also known as volume).'),
            ),
            size_fraction: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The fractional size of a trade (also known as volume).'),
            ),
            tape: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                ),
              ),
            ),
            ticker: v.pipe(v.string(), v.description('The ticker symbol.')),
            trf_id: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'The ID for the Trade Reporting Facility where the trade took place.',
                ),
              ),
            ),
            trf_timestamp: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
                ),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilings10KVXSections = os
  .route({
    method: 'GET',
    path: '/stocks/filings/10-K/vX/sections',
    tags: ['reference'],
    description:
      'SEC document text sections providing raw text content from specific sections of SEC filings (10-K, 10-Q, etc.).',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      section: v.optional(v.picklist(['business', 'risk_factors'])),
      'section.any_of': v.optional(v.picklist(['business', 'risk_factors'])),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      period_end: v.optional(v.string()),
      'period_end.gt': v.optional(v.string()),
      'period_end.gte': v.optional(v.string()),
      'period_end.lt': v.optional(v.string()),
      'period_end.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'period_end.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              cik: v.pipe(
                v.string(),
                v.description('SEC Central Index Key (10 digits, zero-padded).'),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(v.string(), v.description('SEC URL source for the full filing.')),
              period_end: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
                ),
              ),
              section: v.pipe(
                v.string(),
                v.description(
                  "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
                ),
              ),
              text: v.pipe(
                v.string(),
                v.description(
                  'Full raw text content of the section, including headers and formatting.',
                ),
              ),
              ticker: v.pipe(v.string(), v.description('Stock ticker symbol for the company.')),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilings10KVX0Sections = os
  .route({
    method: 'GET',
    path: '/stocks/filings/10-K/vX_0/sections',
    tags: ['reference'],
    description:
      'SEC document text sections providing raw text content from specific sections of SEC filings (10-K, 10-Q, etc.).',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      section: v.optional(v.picklist(['business', 'risk_factors'])),
      'section.any_of': v.optional(v.picklist(['business', 'risk_factors'])),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      period_end: v.optional(v.string()),
      'period_end.gt': v.optional(v.string()),
      'period_end.gte': v.optional(v.string()),
      'period_end.lt': v.optional(v.string()),
      'period_end.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'period_end.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              cik: v.pipe(
                v.string(),
                v.description('SEC Central Index Key (10 digits, zero-padded).'),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(v.string(), v.description('SEC URL source for the full filing.')),
              period_end: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
                ),
              ),
              section: v.pipe(
                v.string(),
                v.description(
                  "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
                ),
              ),
              text: v.pipe(
                v.string(),
                v.description(
                  'Full raw text content of the section, including headers and formatting.',
                ),
              ),
              ticker: v.pipe(v.string(), v.description('Stock ticker symbol for the company.')),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilings8KVXDisclosures = os
  .route({
    method: 'GET',
    path: '/stocks/filings/8-K/vX/disclosures',
    tags: ['reference'],
    description:
      'SEC 8-K filing disclosure categorization. A single 8-K filing can produce multiple rows when it covers multiple disclosure types — each row represents one tagged disclosure within the filing, classified into primary, secondary, and tertiary categories with a supporting text excerpt. The full classification list is available at /stocks/taxonomies/vX/disclosures.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.any_of': v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      tertiary_category: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              accession_number: v.pipe(
                v.string(),
                v.description(
                  "Unique SEC accession number for the filing (e.g., '0000320193-25-000010').",
                ),
              ),
              cik: v.pipe(
                v.string(),
                v.description('SEC Central Index Key of the filer (10 digits, zero-padded).'),
              ),
              filing_date: v.pipe(
                v.string(),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(
                v.string(),
                v.description(
                  'Direct URL to the full submission text file for the filing on SEC EDGAR.',
                ),
              ),
              primary_category: v.pipe(
                v.string(),
                v.description(
                  "Top-level disclosure category (e.g., 'financial_results'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
                ),
              ),
              secondary_category: v.pipe(
                v.string(),
                v.description(
                  "Mid-level disclosure category (e.g., 'earnings_announcement'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
                ),
              ),
              supporting_text: v.pipe(
                v.string(),
                v.description(
                  'A verbatim excerpt from the filing text supporting the assigned categories.',
                ),
              ),
              tertiary_category: v.pipe(
                v.string(),
                v.description(
                  "Most specific disclosure category (e.g., 'quarterly_results'). Filtering on this column must use an exact match. See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
                ),
              ),
              tickers: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of ticker symbols for the filing company. Multiple symbols may indicate different share classes; empty if no ticker is currently mapped to the filer.',
                ),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilings8KVXText = os
  .route({
    method: 'GET',
    path: '/stocks/filings/8-K/vX/text',
    tags: ['reference'],
    description:
      'SEC 8-K filings text providing parsed content from current report filings. 8-K forms report material events such as earnings, acquisitions, executive changes, and other significant corporate events.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      form_type: v.optional(v.string()),
      'form_type.any_of': v.optional(v.string()),
      'form_type.gt': v.optional(v.string()),
      'form_type.gte': v.optional(v.string()),
      'form_type.lt': v.optional(v.string()),
      'form_type.lte': v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              accession_number: v.pipe(
                v.string(),
                v.description(
                  "SEC accession number uniquely identifying the filing (e.g., '0000004962-25-000002').",
                ),
              ),
              cik: v.pipe(
                v.string(),
                v.description('SEC Central Index Key (10 digits, zero-padded).'),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(v.string(), v.description('SEC URL source for the full filing.')),
              form_type: v.pipe(
                v.string(),
                v.description("SEC form type (e.g., '8-K', '8-K/A' for amendments)."),
              ),
              items_text: v.pipe(
                v.string(),
                v.description(
                  'Parsed text content from the 8-K filing, including item numbers and descriptions.',
                ),
              ),
              ticker: v.pipe(v.string(), v.description('Stock ticker symbol for the company.')),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilingsVX13F = os
  .route({
    method: 'GET',
    path: '/stocks/filings/vX/13-F',
    tags: ['reference'],
    description:
      'SEC Form 13F filings data showing institutional investment manager holdings. Form 13F is required to be filed quarterly by institutional investment managers with at least $100 million in qualifying assets under management.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      filer_cik: v.optional(v.string()),
      'filer_cik.any_of': v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              accession_number: v.pipe(
                v.string(),
                v.description(
                  "Unique SEC accession number for the filing (e.g., '0000950123-24-011775').",
                ),
              ),
              cusip: v.pipe(
                v.string(),
                v.description('The CUSIP identifier for the held security.'),
              ),
              file_number: v.pipe(
                v.string(),
                v.description('The 13F-specific file number assigned to the filer.'),
              ),
              filer_cik: v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key (10 digits, zero-padded) of the filing entity.',
                ),
              ),
              filer_name: v.pipe(
                v.string(),
                v.description(
                  "Name of the institutional investment manager filing the report, as reported on the filing's cover page. Null for older text-format filings (before mid-2013), which do not report it in a structured field.",
                ),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(
                v.string(),
                v.description('Direct URL to the filing on the SEC EDGAR website.'),
              ),
              film_number: v.pipe(
                v.string(),
                v.description('SEC EDGAR film number for the filing.'),
              ),
              form_type: v.pipe(
                v.string(),
                v.description(
                  "SEC form type (e.g., '13F-HR' for holdings report, '13F-HR/A' for amended report).",
                ),
              ),
              investment_discretion: v.pipe(
                v.string(),
                v.description(
                  'Type of investment discretion. Possible values: SOLE, SHARED, DFND (defined).',
                ),
              ),
              issuer_name: v.pipe(
                v.string(),
                v.description('Name of the company whose securities are held.'),
              ),
              market_value: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Market value of the holding in USD.'),
              ),
              other_managers: v.pipe(
                v.array(v.string()),
                v.description(
                  'List of names of other manager(s) sharing investment discretion over the reported holdings, if applicable.',
                ),
              ),
              period: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The quarter end date that the filing covers (formatted as YYYY-MM-DD).',
                ),
              ),
              put_call: v.pipe(
                v.string(),
                v.description(
                  'Indicates if the holding is a put or call option. Possible values: PUT, CALL, or empty for common stock.',
                ),
              ),
              shares_or_principal_amount: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of shares or principal amount held.'),
              ),
              shares_or_principal_type: v.pipe(
                v.string(),
                v.description(
                  'Type of amount reported. Possible values: SH (shares), PRN (principal amount).',
                ),
              ),
              title_of_class: v.pipe(
                v.string(),
                v.description("Description of the class of securities held (e.g., 'COM', 'CL A')."),
              ),
              voting_authority_none: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of shares with no voting authority.'),
              ),
              voting_authority_shared: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of shares with shared voting authority.'),
              ),
              voting_authority_sole: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of shares with sole voting authority.'),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilingsVXForm3 = os
  .route({
    method: 'GET',
    path: '/stocks/filings/vX/form-3',
    tags: ['reference'],
    description:
      'SEC Form 3 filings reporting initial statements of beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) when they first acquire a position.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      issuer_cik: v.optional(v.string()),
      'issuer_cik.any_of': v.optional(v.string()),
      owner_cik: v.optional(v.string()),
      'owner_cik.any_of': v.optional(v.string()),
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      form_type: v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              accession_number: v.pipe(
                v.string(),
                v.description(
                  "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
                ),
              ),
              aff_10b5_one: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
                ),
              ),
              date_of_original_submission: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date of the original filing submission for amendment filings (3/A). Null for initial filings (formatted as YYYY-MM-DD).',
                ),
              ),
              direct_or_indirect: v.pipe(
                v.string(),
                v.description("Whether ownership is direct ('D') or indirect ('I')."),
              ),
              exercise_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                ),
              ),
              exercise_price: v.pipe(
                v.number(),
                v.description('Exercise or conversion price of derivative securities in USD.'),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(
                v.string(),
                v.description('Direct URL to the filing on the SEC EDGAR website.'),
              ),
              footnotes: v.pipe(
                v.array(v.partial(v.object({ description: v.string(), id: v.string() }))),
                v.description(
                  'List of footnotes from the filing that are relevant to this row, each with an id and description.',
                ),
              ),
              form_type: v.pipe(
                v.string(),
                v.description("SEC form type ('3' for initial filing, '3/A' for amendments)."),
              ),
              is_director: v.pipe(
                v.boolean(),
                v.description('Whether the reporting owner is a director of the issuer.'),
              ),
              is_officer: v.pipe(
                v.boolean(),
                v.description('Whether the reporting owner is an officer of the issuer.'),
              ),
              is_other: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner has another relationship with the issuer.',
                ),
              ),
              is_ten_percent_owner: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner holds 10% or more of a class of equity securities.',
                ),
              ),
              issuer_cik: v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                ),
              ),
              issuer_name: v.pipe(
                v.string(),
                v.description('Name of the issuer company as reported in the filing.'),
              ),
              nature_of_ownership: v.pipe(
                v.string(),
                v.description("Nature of indirect ownership (e.g., 'By Trust', 'By Spouse')."),
              ),
              not_subject_to_section_16: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
                ),
              ),
              officer_title: v.pipe(
                v.string(),
                v.description('Title of the officer, if the reporting owner is an officer.'),
              ),
              owner_cik: v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                ),
              ),
              owner_name: v.pipe(
                v.string(),
                v.description('Name of the reporting owner (individual or entity).'),
              ),
              period_of_report: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date of the event triggering the filing (formatted as YYYY-MM-DD).'),
              ),
              remarks: v.pipe(
                v.string(),
                v.description('Additional remarks included in the filing.'),
              ),
              security_title: v.pipe(
                v.string(),
                v.description(
                  "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
                ),
              ),
              security_type: v.pipe(
                v.string(),
                v.description("Type of security ('non-derivative' or 'derivative')."),
              ),
              shares_owned: v.pipe(
                v.number(),
                v.description('Number of shares beneficially owned.'),
              ),
              tickers: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
                ),
              ),
              underlying_security_shares: v.pipe(
                v.number(),
                v.description('Number of underlying shares for derivative holdings.'),
              ),
              underlying_security_title: v.pipe(
                v.string(),
                v.description('Title of the underlying security for derivative holdings.'),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilingsVXForm4 = os
  .route({
    method: 'GET',
    path: '/stocks/filings/vX/form-4',
    tags: ['reference'],
    description:
      'SEC Form 4 filings reporting changes in beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) within two business days of a transaction.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      issuer_cik: v.optional(v.string()),
      'issuer_cik.any_of': v.optional(v.string()),
      owner_cik: v.optional(v.string()),
      'owner_cik.any_of': v.optional(v.string()),
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      form_type: v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      transaction_code: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              accession_number: v.pipe(
                v.string(),
                v.description(
                  "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
                ),
              ),
              aff_10b5_one: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
                ),
              ),
              date_of_original_submission: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date of the original filing submission for amendment filings (4/A). Null for standard filings (formatted as YYYY-MM-DD).',
                ),
              ),
              deemed_execution_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
                ),
              ),
              direct_or_indirect: v.pipe(
                v.string(),
                v.description("Whether ownership is direct ('D') or indirect ('I')."),
              ),
              equity_swap_involved: v.pipe(
                v.boolean(),
                v.description('Whether an equity swap was involved in the transaction.'),
              ),
              exercise_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                ),
              ),
              exercise_price: v.pipe(
                v.number(),
                v.description('Exercise or conversion price of derivative securities in USD.'),
              ),
              expiration_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(
                v.string(),
                v.description('Direct URL to the filing on the SEC EDGAR website.'),
              ),
              footnotes: v.pipe(
                v.array(v.partial(v.object({ description: v.string(), id: v.string() }))),
                v.description(
                  'List of footnotes from the filing that are relevant to this row, each with an id and description.',
                ),
              ),
              form_type: v.pipe(
                v.string(),
                v.description("SEC form type ('4' for standard filing, '4/A' for amendments)."),
              ),
              is_director: v.pipe(
                v.boolean(),
                v.description('Whether the reporting owner is a director of the issuer.'),
              ),
              is_officer: v.pipe(
                v.boolean(),
                v.description('Whether the reporting owner is an officer of the issuer.'),
              ),
              is_other: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner has another relationship with the issuer.',
                ),
              ),
              is_ten_percent_owner: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner holds 10% or more of a class of equity securities.',
                ),
              ),
              issuer_cik: v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                ),
              ),
              issuer_name: v.pipe(
                v.string(),
                v.description('Name of the issuer company as reported in the filing.'),
              ),
              nature_of_ownership: v.pipe(
                v.string(),
                v.description("Nature of indirect ownership (e.g., 'By Trust', 'By Spouse')."),
              ),
              not_subject_to_section_16: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
                ),
              ),
              officer_title: v.pipe(
                v.string(),
                v.description('Title of the officer, if the reporting owner is an officer.'),
              ),
              owner_cik: v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                ),
              ),
              owner_name: v.pipe(
                v.string(),
                v.description('Name of the reporting owner (individual or entity).'),
              ),
              period_of_report: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date of the event triggering the filing (formatted as YYYY-MM-DD).'),
              ),
              record_type: v.pipe(
                v.string(),
                v.description("Type of record in the filing (e.g., 'transaction', 'holding')."),
              ),
              remarks: v.pipe(
                v.string(),
                v.description('Additional remarks included in the filing.'),
              ),
              security_title: v.pipe(
                v.string(),
                v.description(
                  "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
                ),
              ),
              security_type: v.pipe(
                v.string(),
                v.description("Type of security ('non-derivative' or 'derivative')."),
              ),
              shares_owned_following_transaction: v.pipe(
                v.number(),
                v.description('Total shares beneficially owned after the transaction.'),
              ),
              tickers: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
                ),
              ),
              transaction_acquired_disposed: v.pipe(
                v.string(),
                v.description("Whether shares were acquired ('A') or disposed of ('D')."),
              ),
              transaction_code: v.pipe(
                v.string(),
                v.description(
                  "SEC transaction code indicating the type of transaction (e.g., 'P' for purchase, 'S' for sale, 'A' for grant/award, 'M' for exercise/conversion).",
                ),
              ),
              transaction_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date of the transaction (formatted as YYYY-MM-DD).'),
              ),
              transaction_price_per_share: v.pipe(
                v.number(),
                v.description('Price per share of the transaction in USD.'),
              ),
              transaction_shares: v.pipe(
                v.number(),
                v.description('Number of shares involved in the transaction.'),
              ),
              transaction_timeliness: v.pipe(
                v.string(),
                v.description("Timeliness of the filing: 'O' (on time) or 'L' (late)."),
              ),
              transaction_value: v.pipe(
                v.number(),
                v.description(
                  'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported.',
                ),
              ),
              underlying_security_shares: v.pipe(
                v.number(),
                v.description('Number of underlying shares for derivative transactions.'),
              ),
              underlying_security_title: v.pipe(
                v.string(),
                v.description('Title of the underlying security for derivative transactions.'),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilingsVXForm5 = os
  .route({
    method: 'GET',
    path: '/stocks/filings/vX/form-5',
    tags: ['reference'],
    description:
      "SEC Form 5 filings: annual statements of changes in beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) within 45 days of the issuer's fiscal year end to report transactions that were exempt from or deferred from Form 4, and any Form 4 transactions that were not reported on time. A filing with several reporting owners has one row per owner for each transaction or holding.",
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      issuer_cik: v.optional(v.string()),
      'issuer_cik.any_of': v.optional(v.string()),
      owner_cik: v.optional(v.string()),
      'owner_cik.any_of': v.optional(v.string()),
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      form_type: v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      transaction_code: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              accession_number: v.pipe(
                v.string(),
                v.description(
                  "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
                ),
              ),
              aff_10b5_one: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the filing indicates a transaction made pursuant to a Rule 10b5-1 trading plan. Filing-level; null on filings before the checkbox was introduced (2023).',
                ),
              ),
              date_of_original_submission: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date of the original filing submission for amendment filings (5/A). Null for standard filings (formatted as YYYY-MM-DD).',
                ),
              ),
              deemed_execution_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
                ),
              ),
              direct_or_indirect: v.pipe(
                v.string(),
                v.description("Whether ownership is direct ('D') or indirect ('I')."),
              ),
              equity_swap_involved: v.pipe(
                v.boolean(),
                v.description('Whether an equity swap was involved in the transaction.'),
              ),
              exercise_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                ),
              ),
              exercise_price: v.pipe(
                v.number(),
                v.description('Exercise or conversion price of derivative securities in USD.'),
              ),
              expiration_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(
                v.string(),
                v.description('Direct URL to the filing on the SEC EDGAR website.'),
              ),
              footnotes: v.pipe(
                v.array(v.partial(v.object({ description: v.string(), id: v.string() }))),
                v.description(
                  'List of footnotes from the filing that are relevant to this row, each with an id and description.',
                ),
              ),
              form3_holdings_reported: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the filing reports holdings that should have been reported on a Form 3. Filing-level, repeated on every row of the filing. Null if not stated.',
                ),
              ),
              form4_transactions_reported: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the filing reports transactions that should have been reported on a Form 4. Filing-level, repeated on every row of the filing. Null if not stated.',
                ),
              ),
              form_type: v.pipe(
                v.string(),
                v.description("SEC form type ('5' for standard filing, '5/A' for amendments)."),
              ),
              is_director: v.pipe(
                v.boolean(),
                v.description('Whether the reporting owner is a director of the issuer.'),
              ),
              is_officer: v.pipe(
                v.boolean(),
                v.description('Whether the reporting owner is an officer of the issuer.'),
              ),
              is_other: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner has another relationship with the issuer.',
                ),
              ),
              is_ten_percent_owner: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner holds 10% or more of a class of equity securities.',
                ),
              ),
              issuer_cik: v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                ),
              ),
              issuer_name: v.pipe(
                v.string(),
                v.description('Name of the issuer company as reported in the filing.'),
              ),
              nature_of_ownership: v.pipe(
                v.string(),
                v.description("Nature of indirect ownership (e.g., 'By Trust', 'By Spouse')."),
              ),
              not_subject_to_section_16: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the reporting owner is no longer subject to Section 16 of the Securities Exchange Act.',
                ),
              ),
              officer_title: v.pipe(
                v.string(),
                v.description('Title of the officer, if the reporting owner is an officer.'),
              ),
              owner_cik: v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                ),
              ),
              owner_name: v.pipe(
                v.string(),
                v.description('Name of the reporting owner (individual or entity).'),
              ),
              period_of_report: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'End of the fiscal year the filing covers (formatted as YYYY-MM-DD).',
                ),
              ),
              record_type: v.pipe(
                v.string(),
                v.description("Type of record in the filing ('transaction' or 'holding')."),
              ),
              remarks: v.pipe(
                v.string(),
                v.description('Additional remarks included in the filing.'),
              ),
              security_title: v.pipe(
                v.string(),
                v.description(
                  "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
                ),
              ),
              security_type: v.pipe(
                v.string(),
                v.description("Type of security ('non_derivative' or 'derivative')."),
              ),
              shares_owned_following_transaction: v.pipe(
                v.number(),
                v.description(
                  'Total shares beneficially owned after the transaction, or currently held for holdings.',
                ),
              ),
              tickers: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
                ),
              ),
              transaction_acquired_disposed: v.pipe(
                v.string(),
                v.description("Whether shares were acquired ('A') or disposed of ('D')."),
              ),
              transaction_code: v.pipe(
                v.string(),
                v.description(
                  "SEC transaction code indicating the type of transaction (e.g., 'G' for gift, 'J' for other acquisition or disposition, 'A' for grant/award, 'S' for sale). Null for holdings.",
                ),
              ),
              transaction_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date of the transaction, formatted as YYYY-MM-DD. Null for holdings.',
                ),
              ),
              transaction_form_type: v.pipe(
                v.string(),
                v.description(
                  "Form the transaction belongs to: '5' for a Form 5 transaction, or '4' for a Form 4 transaction reported late on this Form 5. Null for holdings.",
                ),
              ),
              transaction_price_per_share: v.pipe(
                v.number(),
                v.description('Price per share of the transaction in USD.'),
              ),
              transaction_shares: v.pipe(
                v.number(),
                v.description('Number of shares involved in the transaction.'),
              ),
              transaction_timeliness: v.pipe(
                v.string(),
                v.description(
                  "Timeliness of the transaction: 'E' (early), 'L' (late), or 'O' (on time, or not stated). Always 'O' for holdings.",
                ),
              ),
              transaction_value: v.pipe(
                v.number(),
                v.description(
                  'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported, and for holdings.',
                ),
              ),
              underlying_security_shares: v.pipe(
                v.number(),
                v.description('Number of underlying shares for derivative securities.'),
              ),
              underlying_security_title: v.pipe(
                v.string(),
                v.description('Title of the underlying security for derivative securities.'),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilingsVXIndex = os
  .route({
    method: 'GET',
    path: '/stocks/filings/vX/index',
    tags: ['reference'],
    description:
      'SEC EDGAR master index providing metadata for all SEC filings including form types, filing dates, and direct links to source documents.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      form_type: v.optional(v.string()),
      'form_type.any_of': v.optional(v.string()),
      'form_type.gt': v.optional(v.string()),
      'form_type.gte': v.optional(v.string()),
      'form_type.lt': v.optional(v.string()),
      'form_type.lte': v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              accession_number: v.pipe(
                v.string(),
                v.description(
                  "SEC accession number uniquely identifying the filing (e.g., '0000320193-24-000123').",
                ),
              ),
              cik: v.pipe(
                v.string(),
                v.description('SEC Central Index Key (CIK) identifying the filing entity.'),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              filing_url: v.pipe(
                v.string(),
                v.description('Direct URL to the filing on the SEC EDGAR website.'),
              ),
              form_type: v.pipe(
                v.string(),
                v.description("SEC form type (e.g., '10-K', '10-Q', '8-K', 'S-1', '4', etc.)."),
              ),
              issuer_name: v.pipe(
                v.string(),
                v.description('Name of the company or entity that submitted the filing.'),
              ),
              ticker: v.pipe(
                v.string(),
                v.description('Stock ticker symbol for the filing entity, if available.'),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFilingsVXRiskFactors = os
  .route({
    method: 'GET',
    path: '/stocks/filings/vX/risk-factors',
    tags: ['reference'],
    description: "The risk factors identified in companies' 10K filings.",
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      filing_date: v.optional(v.string()),
      'filing_date.any_of': v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              cik: v.pipe(
                v.string(),
                v.description('SEC Central Index Key (10 digits, zero-padded).'),
              ),
              filing_date: v.pipe(
                v.string(),
                v.description(
                  'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
                ),
              ),
              primary_category: v.pipe(v.string(), v.description('Top-level risk category')),
              secondary_category: v.pipe(v.string(), v.description('Mid-level risk category')),
              supporting_text: v.pipe(
                v.string(),
                v.description('Snippet of text to support the given label'),
              ),
              tertiary_category: v.pipe(
                v.string(),
                v.description('Most specific risk classification'),
              ),
              ticker: v.pipe(v.string(), v.description('Stock ticker symbol for the company.')),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFinancialsV1BalanceSheets = os
  .route({
    method: 'GET',
    path: '/stocks/financials/v1/balance-sheets',
    tags: ['financials'],
    description:
      "A comprehensive financial dataset containing quarterly and annual balance sheet data for public companies. Includes detailed asset, liability, and equity positions representing the company's financial position at specific points in time. Balance sheet data represents point-in-time snapshots rather than cumulative flows, showing what the company owns, owes, and shareholders' equity as of each period end date.",
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      period_end: v.optional(v.string()),
      'period_end.gt': v.optional(v.string()),
      'period_end.gte': v.optional(v.string()),
      'period_end.lt': v.optional(v.string()),
      'period_end.lte': v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      fiscal_year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      fiscal_quarter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timeframe: v.optional(v.string()),
      'timeframe.any_of': v.optional(v.string()),
      'timeframe.gt': v.optional(v.string()),
      'timeframe.gte': v.optional(v.string()),
      'timeframe.lt': v.optional(v.string()),
      'timeframe.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'period_end.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            accounts_payable: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Amounts owed to suppliers and vendors for goods and services purchased on credit.',
                ),
              ),
            ),
            accrued_and_other_current_liabilities: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Current liabilities not classified elsewhere, including accrued expenses, taxes payable, and other obligations due within one year.',
                ),
              ),
            ),
            accumulated_other_comprehensive_income: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Cumulative gains and losses that bypass the income statement, including foreign currency translation adjustments and unrealized gains/losses on securities.',
                ),
              ),
            ),
            additional_paid_in_capital: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Amount received from shareholders in excess of the par or stated value of shares issued.',
                ),
              ),
            ),
            cash_and_equivalents: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Cash on hand and short-term, highly liquid investments that are readily convertible to known amounts of cash.',
                ),
              ),
            ),
            cik: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company's CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
                ),
              ),
            ),
            commitments_and_contingencies: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Disclosed amount related to contractual commitments and potential liabilities that may arise from uncertain future events.',
                ),
              ),
            ),
            common_stock: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Par or stated value of common shares outstanding representing basic ownership in the company.',
                ),
              ),
            ),
            debt_current: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Short-term borrowings and the current portion of long-term debt due within one year.',
                ),
              ),
            ),
            deferred_revenue_current: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Customer payments received in advance for goods or services to be delivered within one year.',
                ),
              ),
            ),
            filing_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
                ),
              ),
            ),
            fiscal_quarter: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
                ),
              ),
            ),
            fiscal_year: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The fiscal year for the reporting period.'),
              ),
            ),
            goodwill: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Intangible asset representing the excess of purchase price over fair value of net assets acquired in business combinations.',
                ),
              ),
            ),
            intangible_assets_net: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Intangible assets other than goodwill, including patents, trademarks, and customer relationships, net of accumulated amortization.',
                ),
              ),
            ),
            inventories: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Raw materials, work-in-process, and finished goods held for sale in the ordinary course of business.',
                ),
              ),
            ),
            long_term_debt_and_capital_lease_obligations: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Long-term borrowings and capital lease obligations with maturities greater than one year.',
                ),
              ),
            ),
            noncontrolling_interest: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Equity in consolidated subsidiaries not owned by the parent company, representing minority shareholders' ownership.",
                ),
              ),
            ),
            other_assets: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Non-current assets not classified elsewhere, including long-term investments, deferred tax assets, and other long-term assets.',
                ),
              ),
            ),
            other_current_assets: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Current assets not classified elsewhere, including prepaid expenses, taxes receivable, and other assets expected to be converted to cash within one year.',
                ),
              ),
            ),
            other_equity: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Equity components not classified elsewhere in shareholders' equity.",
                ),
              ),
            ),
            other_noncurrent_liabilities: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Non-current liabilities not classified elsewhere, including deferred tax liabilities, pension obligations, and other long-term liabilities.',
                ),
              ),
            ),
            period_end: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'The last date of the reporting period, representing the specific point in time when the balance sheet snapshot was taken.',
                ),
              ),
            ),
            preferred_stock: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Par or stated value of preferred shares outstanding with preferential rights over common stock.',
                ),
              ),
            ),
            property_plant_equipment_net: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Tangible fixed assets used in operations, reported net of accumulated depreciation.',
                ),
              ),
            ),
            receivables: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Amounts owed to the company by customers and other parties, primarily accounts receivable, net of allowances for doubtful accounts.',
                ),
              ),
            ),
            retained_earnings_deficit: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Cumulative net income earned by the company less dividends paid to shareholders since inception.',
                ),
              ),
            ),
            short_term_investments: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Marketable securities and other investments with maturities of one year or less that are not classified as cash equivalents.',
                ),
              ),
            ),
            tickers: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
                ),
              ),
            ),
            timeframe: v.pipe(
              v.string(),
              v.description(
                'The reporting period type. Possible values include: quarterly, annual.',
              ),
            ),
            total_assets: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Sum of all current and non-current assets representing everything the company owns or controls.',
                ),
              ),
            ),
            total_current_assets: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Sum of all current assets expected to be converted to cash, sold, or consumed within one year.',
                ),
              ),
            ),
            total_current_liabilities: v.optional(
              v.pipe(
                v.number(),
                v.description('Sum of all liabilities expected to be settled within one year.'),
              ),
            ),
            total_equity: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Sum of all equity components representing shareholders' total ownership interest in the company.",
                ),
              ),
            ),
            total_equity_attributable_to_parent: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Total shareholders' equity attributable to the parent company, excluding noncontrolling interests.",
                ),
              ),
            ),
            total_liabilities: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Sum of all current and non-current liabilities representing everything the company owes.',
                ),
              ),
            ),
            total_liabilities_and_equity: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Sum of total liabilities and total equity, which should equal total assets per the fundamental accounting equation.',
                ),
              ),
            ),
            treasury_stock: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Cost of the company's own shares that have been repurchased and are held in treasury, typically reported as a negative value.",
                ),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFinancialsV1CashFlowStatements = os
  .route({
    method: 'GET',
    path: '/stocks/financials/v1/cash-flow-statements',
    tags: ['financials'],
    description:
      'A comprehensive financial dataset containing quarterly, annual, and trailing twelve-month cash flow statement data for public companies. Includes detailed operating, investing, and financing cash flows with proper TTM calculations that sum all cash flow components over four quarters. TTM records are validated to ensure exactly four distinct quarters spanning 250-400 days for accurate trailing twelve-month cash flow analysis.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      period_end: v.optional(v.string()),
      'period_end.gt': v.optional(v.string()),
      'period_end.gte': v.optional(v.string()),
      'period_end.lt': v.optional(v.string()),
      'period_end.lte': v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      fiscal_year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      fiscal_quarter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timeframe: v.optional(v.string()),
      'timeframe.any_of': v.optional(v.string()),
      'timeframe.gt': v.optional(v.string()),
      'timeframe.gte': v.optional(v.string()),
      'timeframe.lt': v.optional(v.string()),
      'timeframe.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'period_end.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              cash_from_operating_activities_continuing_operations: v.pipe(
                v.number(),
                v.description(
                  'Cash generated from continuing business operations before discontinued operations.',
                ),
              ),
              change_in_cash_and_equivalents: v.pipe(
                v.number(),
                v.description(
                  'Net change in cash and cash equivalents during the period, representing the sum of operating, investing, and financing cash flows plus currency effects.',
                ),
              ),
              change_in_other_operating_assets_and_liabilities_net: v.pipe(
                v.number(),
                v.description(
                  'Net change in working capital components including accounts receivable, inventory, accounts payable, and other operating items.',
                ),
              ),
              cik: v.pipe(
                v.string(),
                v.description(
                  "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
                ),
              ),
              depreciation_depletion_and_amortization: v.pipe(
                v.number(),
                v.description(
                  'Non-cash charges for the reduction in value of tangible and intangible assets over time.',
                ),
              ),
              dividends: v.pipe(
                v.number(),
                v.description(
                  'Cash payments to shareholders in the form of dividends, typically reported as negative values.',
                ),
              ),
              effect_of_currency_exchange_rate: v.pipe(
                v.number(),
                v.description(
                  'Impact of foreign exchange rate changes on cash and cash equivalents denominated in foreign currencies.',
                ),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
                ),
              ),
              fiscal_quarter: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
                ),
              ),
              fiscal_year: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The fiscal year for the reporting period.'),
              ),
              income_loss_from_discontinued_operations: v.pipe(
                v.number(),
                v.description(
                  'After-tax income or loss from business operations that have been discontinued.',
                ),
              ),
              long_term_debt_issuances_repayments: v.pipe(
                v.number(),
                v.description(
                  'Net cash flows from issuing or repaying long-term debt obligations.',
                ),
              ),
              net_cash_from_financing_activities: v.pipe(
                v.number(),
                v.description(
                  'Total cash generated or used by financing activities, including debt issuance, debt repayment, dividends, and share transactions.',
                ),
              ),
              net_cash_from_financing_activities_continuing_operations: v.pipe(
                v.number(),
                v.description(
                  'Cash flows from financing activities of continuing operations before discontinued operations.',
                ),
              ),
              net_cash_from_financing_activities_discontinued_operations: v.pipe(
                v.number(),
                v.description(
                  'Cash flows from financing activities of discontinued business segments.',
                ),
              ),
              net_cash_from_investing_activities: v.pipe(
                v.number(),
                v.description(
                  'Total cash generated or used by investing activities, including capital expenditures, acquisitions, and asset sales.',
                ),
              ),
              net_cash_from_investing_activities_continuing_operations: v.pipe(
                v.number(),
                v.description(
                  'Cash flows from investing activities of continuing operations before discontinued operations.',
                ),
              ),
              net_cash_from_investing_activities_discontinued_operations: v.pipe(
                v.number(),
                v.description(
                  'Cash flows from investing activities of discontinued business segments.',
                ),
              ),
              net_cash_from_operating_activities: v.pipe(
                v.number(),
                v.description(
                  'Total cash generated or used by operating activities, representing cash flow from core business operations.',
                ),
              ),
              net_cash_from_operating_activities_discontinued_operations: v.pipe(
                v.number(),
                v.description(
                  'Cash flows from operating activities of discontinued business segments.',
                ),
              ),
              net_income: v.pipe(
                v.number(),
                v.description(
                  'Net income used as the starting point for operating cash flow calculations.',
                ),
              ),
              noncontrolling_interests: v.pipe(
                v.number(),
                v.description(
                  'Cash flows related to minority shareholders in consolidated subsidiaries.',
                ),
              ),
              other_cash_adjustments: v.pipe(
                v.number(),
                v.description(
                  'Other miscellaneous adjustments to cash flows not classified elsewhere.',
                ),
              ),
              other_financing_activities: v.pipe(
                v.number(),
                v.description(
                  'Cash flows from financing activities not classified elsewhere, including share repurchases and other equity transactions.',
                ),
              ),
              other_investing_activities: v.pipe(
                v.number(),
                v.description(
                  'Cash flows from investing activities not classified elsewhere, including acquisitions, divestitures, and investments.',
                ),
              ),
              other_operating_activities: v.pipe(
                v.number(),
                v.description(
                  'Other adjustments to reconcile net income to operating cash flow not classified elsewhere.',
                ),
              ),
              period_end: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The last date of the reporting period (formatted as YYYY-MM-DD).'),
              ),
              purchase_of_property_plant_and_equipment: v.pipe(
                v.number(),
                v.description(
                  'Cash outflows for capital expenditures on fixed assets, typically reported as negative values.',
                ),
              ),
              sale_of_property_plant_and_equipment: v.pipe(
                v.number(),
                v.description(
                  'Cash inflows from disposing of fixed assets, typically reported as positive values.',
                ),
              ),
              short_term_debt_issuances_repayments: v.pipe(
                v.number(),
                v.description(
                  'Net cash flows from issuing or repaying short-term debt obligations.',
                ),
              ),
              tickers: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
                ),
              ),
              timeframe: v.pipe(
                v.string(),
                v.description(
                  'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
                ),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFinancialsV1IncomeStatements = os
  .route({
    method: 'GET',
    path: '/stocks/financials/v1/income-statements',
    tags: ['financials'],
    description:
      'A comprehensive database of income statement financial data for public companies, including key metrics such as revenue, expenses, and net income for various reporting periods.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      period_end: v.optional(v.string()),
      'period_end.gt': v.optional(v.string()),
      'period_end.gte': v.optional(v.string()),
      'period_end.lt': v.optional(v.string()),
      'period_end.lte': v.optional(v.string()),
      filing_date: v.optional(v.string()),
      'filing_date.gt': v.optional(v.string()),
      'filing_date.gte': v.optional(v.string()),
      'filing_date.lt': v.optional(v.string()),
      'filing_date.lte': v.optional(v.string()),
      fiscal_year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_year.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      fiscal_quarter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'fiscal_quarter.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timeframe: v.optional(v.string()),
      'timeframe.any_of': v.optional(v.string()),
      'timeframe.gt': v.optional(v.string()),
      'timeframe.gte': v.optional(v.string()),
      'timeframe.lt': v.optional(v.string()),
      'timeframe.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'period_end.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              basic_earnings_per_share: v.pipe(
                v.number(),
                v.description(
                  'Earnings per share calculated using the weighted average number of basic shares outstanding. For TTM records, recalculated as TTM net income divided by average basic shares outstanding over the four quarters.',
                ),
              ),
              basic_shares_outstanding: v.pipe(
                v.number(),
                v.description(
                  'Weighted average number of common shares outstanding during the period, used in basic EPS calculation. For TTM records, represents the average over the four most recent quarters.',
                ),
              ),
              cik: v.pipe(
                v.string(),
                v.description(
                  "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
                ),
              ),
              consolidated_net_income_loss: v.pipe(
                v.number(),
                v.description(
                  'Total net income or loss for the consolidated entity including all subsidiaries.',
                ),
              ),
              cost_of_revenue: v.pipe(
                v.number(),
                v.description(
                  'Direct costs attributable to the production of goods or services sold, also known as cost of goods sold (COGS).',
                ),
              ),
              depreciation_depletion_amortization: v.pipe(
                v.number(),
                v.description(
                  'Non-cash expenses representing the allocation of asset costs over their useful lives.',
                ),
              ),
              diluted_earnings_per_share: v.pipe(
                v.number(),
                v.description(
                  'Earnings per share calculated using diluted shares outstanding, including the effect of potentially dilutive securities. For TTM records, recalculated as TTM net income divided by average diluted shares outstanding over the four quarters.',
                ),
              ),
              diluted_shares_outstanding: v.pipe(
                v.number(),
                v.description(
                  'Weighted average number of shares outstanding including the dilutive effect of stock options, warrants, and convertible securities. For TTM records, represents the average over the four most recent quarters.',
                ),
              ),
              discontinued_operations: v.pipe(
                v.number(),
                v.description(
                  'After-tax results from business segments that have been or will be disposed of.',
                ),
              ),
              ebitda: v.pipe(
                v.number(),
                v.description(
                  'Earnings before interest, taxes, depreciation, and amortization, a measure of operating performance.',
                ),
              ),
              equity_in_affiliates: v.pipe(
                v.number(),
                v.description(
                  "The company's share of income or losses from equity method investments in affiliated companies.",
                ),
              ),
              extraordinary_items: v.pipe(
                v.number(),
                v.description(
                  'Unusual and infrequent gains or losses that are both unusual in nature and infrequent in occurrence.',
                ),
              ),
              filing_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
                ),
              ),
              fiscal_quarter: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
                ),
              ),
              fiscal_year: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The fiscal year for the reporting period.'),
              ),
              gross_profit: v.pipe(
                v.number(),
                v.description(
                  'Revenue minus cost of revenue, representing profit before operating expenses.',
                ),
              ),
              income_before_income_taxes: v.pipe(
                v.number(),
                v.description(
                  'Pre-tax income calculated as operating income plus total other income/expense.',
                ),
              ),
              income_taxes: v.pipe(
                v.number(),
                v.description('Income tax expense or benefit for the period.'),
              ),
              interest_expense: v.pipe(
                v.number(),
                v.description(
                  'Cost of borrowed funds, including interest on debt and other financing obligations.',
                ),
              ),
              interest_income: v.pipe(
                v.number(),
                v.description(
                  'Income earned from interest-bearing investments and cash equivalents.',
                ),
              ),
              net_income_loss_attributable_common_shareholders: v.pipe(
                v.number(),
                v.description(
                  'Net income or loss available to common shareholders after preferred dividends and noncontrolling interests.',
                ),
              ),
              noncontrolling_interest: v.pipe(
                v.number(),
                v.description(
                  'The portion of net income attributable to minority shareholders in consolidated subsidiaries.',
                ),
              ),
              operating_income: v.pipe(
                v.number(),
                v.description(
                  'Income from operations calculated as gross profit minus total operating expenses, excluding non-operating items.',
                ),
              ),
              other_income_expense: v.pipe(
                v.number(),
                v.description(
                  "Non-operating income and expenses not related to the company's core business operations.",
                ),
              ),
              other_operating_expenses: v.pipe(
                v.number(),
                v.description('Operating expenses not classified in the main expense categories.'),
              ),
              period_end: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The last date of the reporting period (formatted as YYYY-MM-DD).'),
              ),
              preferred_stock_dividends_declared: v.pipe(
                v.number(),
                v.description('Dividends declared on preferred stock during the period.'),
              ),
              research_development: v.pipe(
                v.number(),
                v.description(
                  'Expenses incurred for research and development activities to create new products or improve existing ones.',
                ),
              ),
              revenue: v.pipe(
                v.number(),
                v.description(
                  "Total revenue or net sales for the period, representing the company's gross income from operations.",
                ),
              ),
              selling_general_administrative: v.pipe(
                v.number(),
                v.description(
                  'Expenses related to selling products and general administrative costs not directly tied to production.',
                ),
              ),
              tickers: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
                ),
              ),
              timeframe: v.pipe(
                v.string(),
                v.description(
                  'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
                ),
              ),
              total_operating_expenses: v.pipe(
                v.number(),
                v.description(
                  'Sum of all operating expenses including cost of revenue, SG&A, R&D, depreciation, and other operating expenses.',
                ),
              ),
              total_other_income_expense: v.pipe(
                v.number(),
                v.description(
                  'Net total of all non-operating income and expenses including interest income, interest expense, and other items.',
                ),
              ),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksFinancialsV1Ratios = os
  .route({
    method: 'GET',
    path: '/stocks/financials/v1/ratios',
    tags: ['financials'],
    description:
      "A comprehensive financial ratios dataset providing key valuation, profitability, liquidity, and leverage metrics for public companies. Combines data from income statements, balance sheets, and cash flow statements with daily stock prices to calculate ratios on a daily basis. Uses trailing twelve months (TTM) data for income/cash flow metrics and quarterly data for balance sheet items. Fundamental data updates are applied starting from each filing's period end date. Market cap calculations use point-in-time shares outstanding for historical accuracy.",
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      cik: v.optional(v.string()),
      'cik.any_of': v.optional(v.string()),
      'cik.gt': v.optional(v.string()),
      'cik.gte': v.optional(v.string()),
      'cik.lt': v.optional(v.string()),
      'cik.lte': v.optional(v.string()),
      price: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      average_volume: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'average_volume.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'average_volume.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'average_volume.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'average_volume.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      market_cap: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'market_cap.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'market_cap.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'market_cap.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'market_cap.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      earnings_per_share: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'earnings_per_share.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'earnings_per_share.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'earnings_per_share.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'earnings_per_share.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      price_to_earnings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_earnings.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_earnings.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_earnings.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_earnings.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      price_to_book: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_book.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_book.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_book.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_book.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      price_to_sales: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_sales.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_sales.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_sales.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_sales.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      price_to_cash_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_cash_flow.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_cash_flow.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_cash_flow.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_cash_flow.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      price_to_free_cash_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_free_cash_flow.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_free_cash_flow.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_free_cash_flow.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price_to_free_cash_flow.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      dividend_yield: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'dividend_yield.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'dividend_yield.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'dividend_yield.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'dividend_yield.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      return_on_assets: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'return_on_assets.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'return_on_assets.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'return_on_assets.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'return_on_assets.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      return_on_equity: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'return_on_equity.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'return_on_equity.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'return_on_equity.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'return_on_equity.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      debt_to_equity: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'debt_to_equity.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'debt_to_equity.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'debt_to_equity.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'debt_to_equity.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      current: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'current.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'current.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'current.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'current.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quick: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quick.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quick.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quick.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'quick.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cash: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'cash.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'cash.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'cash.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'cash.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      ev_to_sales: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'ev_to_sales.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'ev_to_sales.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'ev_to_sales.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'ev_to_sales.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      ev_to_ebitda: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'ev_to_ebitda.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'ev_to_ebitda.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'ev_to_ebitda.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'ev_to_ebitda.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      enterprise_value: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'enterprise_value.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'enterprise_value.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'enterprise_value.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'enterprise_value.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      free_cash_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'free_cash_flow.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'free_cash_flow.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'free_cash_flow.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'free_cash_flow.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            average_volume: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Average trading volume over the last 30 trading days, providing context for liquidity.',
                ),
              ),
            ),
            cash: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Cash ratio, calculated as cash and cash equivalents divided by current liabilities, measuring the most liquid form of liquidity coverage.',
                ),
              ),
            ),
            cik: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Central Index Key (CIK) number assigned by the SEC to identify the company.',
                ),
              ),
            ),
            current: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Current ratio, calculated as total current assets divided by total current liabilities, measuring short-term liquidity.',
                ),
              ),
            ),
            date: v.pipe(
              v.string(),
              v.description(
                'Date for which the ratios are calculated, representing the trading date with available price data.',
              ),
            ),
            debt_to_equity: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Debt-to-equity ratio, calculated as total debt (current debt plus long-term debt) divided by total shareholders' equity, measuring financial leverage.",
                ),
              ),
            ),
            dividend_yield: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Dividend yield, calculated as annual dividends per share divided by stock price, measuring the income return on investment.',
                ),
              ),
            ),
            earnings_per_share: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Earnings per share, calculated as trailing twelve months (TTM) net income available to common shareholders divided by point-in-time shares outstanding as of the price date, assuming all shares of other share classes are converted to this share class. This is not weighted average basic or diluted shares outstanding, so this value will not match the reported basic or diluted EPS on the income statements endpoint.',
                ),
              ),
            ),
            enterprise_value: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Enterprise value, calculated as market capitalization plus total debt minus cash and cash equivalents, representing total company value.',
                ),
              ),
            ),
            ev_to_ebitda: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Enterprise value to EBITDA ratio, calculated as enterprise value divided by EBITDA, measuring company valuation relative to earnings before interest, taxes, depreciation, and amortization.',
                ),
              ),
            ),
            ev_to_sales: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Enterprise value to sales ratio, calculated as enterprise value divided by revenue, measuring company valuation relative to sales.',
                ),
              ),
            ),
            free_cash_flow: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Free cash flow, calculated as operating cash flow minus capital expenditures (purchase of property, plant, and equipment).',
                ),
              ),
            ),
            market_cap: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Market capitalization, calculated as stock price multiplied by total shares outstanding.',
                ),
              ),
            ),
            price: v.pipe(
              v.number(),
              v.description(
                'Stock price used in ratio calculations, typically the closing price for the given date.',
              ),
            ),
            price_to_book: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Price-to-book ratio, calculated as stock price divided by book value per share, comparing market value to book value.',
                ),
              ),
            ),
            price_to_cash_flow: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Price-to-cash-flow ratio, calculated as stock price divided by operating cash flow per share. Only calculated when operating cash flow per share is positive.',
                ),
              ),
            ),
            price_to_earnings: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Price-to-earnings ratio, calculated as stock price divided by earnings per share. Only calculated when earnings per share is positive.',
                ),
              ),
            ),
            price_to_free_cash_flow: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Price-to-free-cash-flow ratio, calculated as stock price divided by free cash flow per share. Only calculated when free cash flow per share is positive.',
                ),
              ),
            ),
            price_to_sales: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Price-to-sales ratio, calculated as stock price divided by revenue per share, measuring valuation relative to sales.',
                ),
              ),
            ),
            quick: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Quick ratio (acid-test ratio), calculated as (current assets minus inventories) divided by current liabilities, measuring immediate liquidity.',
                ),
              ),
            ),
            return_on_assets: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Return on assets ratio, calculated as net income divided by total assets, measuring how efficiently a company uses its assets to generate profit.',
                ),
              ),
            ),
            return_on_equity: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Return on equity ratio, calculated as net income divided by total shareholders' equity, measuring profitability relative to shareholders' equity.",
                ),
              ),
            ),
            ticker: v.pipe(v.string(), v.description('Stock ticker symbol for the company.')),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksInsidersVXActivity = os
  .route({
    method: 'GET',
    path: '/stocks/insiders/vX/activity',
    tags: ['reference'],
    description:
      "Daily insider trading activity per issuer: open-market purchases and sales by directors, officers, and 10%+ shareholders, summed per issuer and transaction date from SEC Forms 4 and 5. Sum rows over a date range to build a rolling window of net insider buying or selling. Only purchases and sales of non-derivative securities count; grants, exercises, tax withholding, and gifts do not. Each transaction is counted once even when several reporting owners filed it jointly. Transactions replaced by a later amendment are excluded, and only transactions that could have been executed in the market are counted: the filed price is within 10% of the issuer's common-stock range on the transaction date, the size is at most 25% of the issuer's shares outstanding, and purchases are at most 10 times (sales 100 times) that day's consolidated volume. That excludes filer errors and bogus filings (an aggregate price entered as per-share, impossible share counts) and limits coverage to issuers with a listed common stock and a market price that day. A transaction reported by several affiliated entities, in one filing or several, is counted once. The underlying filings are available from the Form 4 and Form 5 endpoints.",
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      issuer_cik: v.optional(v.string()),
      'issuer_cik.any_of': v.optional(v.string()),
      transaction_date: v.optional(v.string()),
      'transaction_date.gt': v.optional(v.string()),
      'transaction_date.gte': v.optional(v.string()),
      'transaction_date.lt': v.optional(v.string()),
      'transaction_date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'transaction_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            issuer_cik: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                ),
              ),
            ),
            issuer_name: v.optional(
              v.pipe(
                v.string(),
                v.description('Name of the issuer company as reported in the filings.'),
              ),
            ),
            last_filing_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Filing date of the latest filing that reported one of these transactions (formatted as YYYY-MM-DD). Transactions are usually filed within two business days.',
                ),
              ),
            ),
            net_shares: v.pipe(v.number(), v.description('Shares purchased minus shares sold.')),
            net_value: v.pipe(
              v.number(),
              v.description('Value purchased minus value sold in USD.'),
            ),
            planned_purchase_value: v.pipe(
              v.number(),
              v.description(
                'Value of shares purchased under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
              ),
            ),
            planned_sale_value: v.pipe(
              v.number(),
              v.description(
                'Value of shares sold under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
              ),
            ),
            purchase_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of open-market purchase transactions.'),
            ),
            purchase_shares: v.pipe(v.number(), v.description('Shares purchased.')),
            purchase_value: v.pipe(v.number(), v.description('Value of shares purchased in USD.')),
            purchaser_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of distinct insiders who purchased.'),
            ),
            sale_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of open-market sale transactions.'),
            ),
            sale_shares: v.pipe(v.number(), v.description('Shares sold.')),
            sale_value: v.pipe(v.number(), v.description('Value of shares sold in USD.')),
            seller_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of distinct insiders who sold.'),
            ),
            tickers: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'Ticker symbols of the issuer as of the transaction date. Multiple symbols may indicate different share classes; the totals cover the issuer, not each ticker.',
                ),
              ),
            ),
            transaction_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date of the transactions (formatted as YYYY-MM-DD).'),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksInsidersVXHoldings = os
  .route({
    method: 'GET',
    path: '/stocks/insiders/vX/holdings',
    tags: ['reference'],
    description:
      "Insiders of each issuer: one row per reporting owner per issuer, from every SEC Form 3, 4, and 5 filing, with the shares they hold. Use it to see who the insiders of a company are and how much each owns, or to find the CIK of a director, officer, or 10%+ shareholder and then query the Form 4 endpoint by owner_cik for their filings across issuers. Name, roles, and title reflect the owner's most recent filing for that issuer. Share totals sum the latest reported balance of each of the owner's non-derivative positions (direct holdings and each trust, LLC, or family vehicle); see position_count and oldest_position_date for how fresh the sum is.",
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      tickers: v.optional(v.string()),
      'tickers.all_of': v.optional(v.string()),
      'tickers.any_of': v.optional(v.string()),
      issuer_cik: v.optional(v.string()),
      'issuer_cik.any_of': v.optional(v.string()),
      owner_cik: v.optional(v.string()),
      'owner_cik.any_of': v.optional(v.string()),
      last_filing_date: v.optional(v.string()),
      'last_filing_date.gt': v.optional(v.string()),
      'last_filing_date.gte': v.optional(v.string()),
      'last_filing_date.lt': v.optional(v.string()),
      'last_filing_date.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'last_filing_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            filing_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of Form 3, 4, and 5 filings by the owner for this issuer.'),
            ),
            first_filing_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  "Date of the owner's first Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD). Filings begin in 2003.",
                ),
              ),
            ),
            issuer_cik: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                ),
              ),
            ),
            issuer_name: v.optional(
              v.pipe(
                v.string(),
                v.description('Name of the issuer company as reported in the most recent filing.'),
              ),
            ),
            last_filing_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  "Date of the owner's most recent Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD).",
                ),
              ),
            ),
            officer_title: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Title of the officer in the most recent filing, if the reporting owner is an officer.',
                ),
              ),
            ),
            oldest_position_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Earliest as_of_date among the summed positions (formatted as YYYY-MM-DD). A date far behind last_filing_date means at least one position has not been restated recently and may be stale.',
                ),
              ),
            ),
            owner_cik: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'SEC Central Index Key of the reporting owner (10 digits, zero-padded). Stable across issuers and years; use it to follow a person through the Form 3, 4, and 5 endpoints.',
                ),
              ),
            ),
            owner_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Name of the reporting owner (individual or entity) as reported in the most recent filing.',
                ),
              ),
            ),
            ownership_pct: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "shares_owned as a percentage of the issuer's shares outstanding (largest share class) as of last_filing_date. Absent when shares outstanding is not available for the issuer.",
                ),
              ),
            ),
            position_count: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Number of positions summed into shares_owned: one for direct holdings plus one per indirect vehicle.',
                ),
              ),
            ),
            roles: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'Relationships of the reporting owner to the issuer in the most recent filing. Possible values: director, officer, ten_percent_owner, other.',
                ),
              ),
            ),
            shares_owned: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Shares of the issuer's non-derivative securities the owner holds: the sum of the latest reported balance of each position (direct, and each indirect vehicle) across their Form 3, 4, and 5 filings. As filed, not adjusted for splits. Unexercised options and other derivative securities are not included. Absent when the owner has never reported a share balance.",
                ),
              ),
            ),
            shares_owned_direct: v.optional(
              v.pipe(v.number(), v.description("Shares held directly, in the owner's own name.")),
            ),
            shares_owned_indirect: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Shares held indirectly through trusts, LLCs, family members, and other vehicles.',
                ),
              ),
            ),
            tickers: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  "Ticker symbols of the issuer as of the owner's most recent filing. Multiple symbols may indicate different share classes.",
                ),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksTaxonomiesVXDisclosures = os
  .route({
    method: 'GET',
    path: '/stocks/taxonomies/vX/disclosures',
    tags: ['reference'],
    description:
      'The complete list of 8-K disclosure classifications used in the 8-K disclosures endpoint.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      taxonomy: v.optional(v.string()),
      'taxonomy.any_of': v.optional(v.string()),
      'taxonomy.gt': v.optional(v.string()),
      'taxonomy.gte': v.optional(v.string()),
      'taxonomy.lt': v.optional(v.string()),
      'taxonomy.lte': v.optional(v.string()),
      primary_category: v.optional(v.string()),
      'primary_category.any_of': v.optional(v.string()),
      'primary_category.gt': v.optional(v.string()),
      'primary_category.gte': v.optional(v.string()),
      'primary_category.lt': v.optional(v.string()),
      'primary_category.lte': v.optional(v.string()),
      secondary_category: v.optional(v.string()),
      'secondary_category.any_of': v.optional(v.string()),
      'secondary_category.gt': v.optional(v.string()),
      'secondary_category.gte': v.optional(v.string()),
      'secondary_category.lt': v.optional(v.string()),
      'secondary_category.lte': v.optional(v.string()),
      tertiary_category: v.optional(v.string()),
      'tertiary_category.any_of': v.optional(v.string()),
      'tertiary_category.gt': v.optional(v.string()),
      'tertiary_category.gte': v.optional(v.string()),
      'tertiary_category.lt': v.optional(v.string()),
      'tertiary_category.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'taxonomy.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            description: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Detailed explanation of what the disclosure category covers, including typical examples.',
                ),
              ),
            ),
            primary_category: v.optional(
              v.pipe(v.string(), v.description('Top-level disclosure category.')),
            ),
            secondary_category: v.optional(
              v.pipe(v.string(), v.description('Mid-level disclosure category.')),
            ),
            taxonomy: v.pipe(
              v.string(),
              v.description("Taxonomy version that defines this classification (e.g., '1.0')."),
            ),
            tertiary_category: v.optional(
              v.pipe(v.string(), v.description('Most specific disclosure category.')),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksTaxonomiesVXRiskFactors = os
  .route({
    method: 'GET',
    path: '/stocks/taxonomies/vX/risk-factors',
    tags: ['reference'],
    description:
      'The complete list of risk factor classifications used in the risk factors endpoint.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      taxonomy: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'taxonomy.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'taxonomy.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'taxonomy.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'taxonomy.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      primary_category: v.optional(v.string()),
      'primary_category.any_of': v.optional(v.string()),
      'primary_category.gt': v.optional(v.string()),
      'primary_category.gte': v.optional(v.string()),
      'primary_category.lt': v.optional(v.string()),
      'primary_category.lte': v.optional(v.string()),
      secondary_category: v.optional(v.string()),
      'secondary_category.any_of': v.optional(v.string()),
      'secondary_category.gt': v.optional(v.string()),
      'secondary_category.gte': v.optional(v.string()),
      'secondary_category.lt': v.optional(v.string()),
      'secondary_category.lte': v.optional(v.string()),
      tertiary_category: v.optional(v.string()),
      'tertiary_category.any_of': v.optional(v.string()),
      'tertiary_category.gt': v.optional(v.string()),
      'tertiary_category.gte': v.optional(v.string()),
      'tertiary_category.lt': v.optional(v.string()),
      'tertiary_category.lte': v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'taxonomy.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            description: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Detailed explanation of what this risk category encompasses, including specific examples and potential impacts',
                ),
              ),
            ),
            primary_category: v.optional(
              v.pipe(v.string(), v.description('Top-level risk category')),
            ),
            secondary_category: v.optional(
              v.pipe(v.string(), v.description('Mid-level risk category')),
            ),
            taxonomy: v.pipe(
              v.number(),
              v.description("Version identifier (e.g., '1.0', '1.1') for the taxonomy"),
            ),
            tertiary_category: v.optional(
              v.pipe(v.string(), v.description('Most specific risk classification')),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksV1Dividends = os
  .route({
    method: 'GET',
    path: '/stocks/v1/dividends',
    tags: ['us_stocks_reference'],
    description:
      'Contains historical dividend payment records for US stocks with split-adjusted amounts and historical adjustment factors for price normalization.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      ex_dividend_date: v.optional(v.string()),
      'ex_dividend_date.gt': v.optional(v.string()),
      'ex_dividend_date.gte': v.optional(v.string()),
      'ex_dividend_date.lt': v.optional(v.string()),
      'ex_dividend_date.lte': v.optional(v.string()),
      frequency: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'frequency.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'frequency.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'frequency.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'frequency.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      distribution_type: v.optional(
        v.picklist(['recurring', 'special', 'supplemental', 'irregular', 'unknown']),
      ),
      'distribution_type.any_of': v.optional(
        v.picklist(['recurring', 'special', 'supplemental', 'irregular', 'unknown']),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            cash_amount: v.optional(
              v.pipe(
                v.number(),
                v.description('Original dividend amount per share in the specified currency'),
              ),
            ),
            currency: v.optional(
              v.pipe(
                v.string(),
                v.description('Currency code for the dividend payment (e.g., USD, CAD)'),
              ),
            ),
            declaration_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date when the company officially announced the dividend'),
              ),
            ),
            distribution_type: v.pipe(
              v.string(),
              v.description(
                "Classification describing the nature of this dividend's recurrence pattern: recurring (paid on a regular schedule), special (one-time or commemorative), supplemental (extra beyond the regular schedule), irregular (unpredictable or non-recurring), unknown (cannot be classified from available data)",
              ),
            ),
            ex_dividend_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date when the stock begins trading without the dividend value'),
              ),
            ),
            frequency: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  "How many times per year this dividend is expected to occur. A value of 0 means the distribution is non-recurring or irregular (e.g., special, supplemental, or a one-off dividend). Other possible values include 1 (annual), 2 (semi-annual), 3 (trimester), 4 (quarterly), 12 (monthly), 24 (bi-monthly), 52 (weekly), 104 (bi-weekly), and 365 (daily) depending on the issuer's declared or inferred payout cadence.",
                ),
              ),
            ),
            historical_adjustment_factor: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "Cumulative adjustment factor used to offset dividend effects on historical prices. To adjust a historical price for dividends: for a price on date D, find the first dividend whose `ex_dividend_date` is after date D and multiply the price by that dividend's `historical_adjustment_factor`.",
                ),
              ),
            ),
            id: v.optional(
              v.pipe(v.string(), v.description('Unique identifier for each dividend record')),
            ),
            pay_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date when the dividend payment is distributed to shareholders'),
              ),
            ),
            record_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when shareholders must be on record to be eligible for the dividend payment',
                ),
              ),
            ),
            split_adjusted_cash_amount: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Dividend amount adjusted for stock splits that occurred after the dividend was paid, expressed on a current share basis',
                ),
              ),
            ),
            ticker: v.optional(
              v.pipe(
                v.string(),
                v.description('Stock symbol for the company issuing the dividend'),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksV1Exchanges = os
  .route({
    method: 'GET',
    path: '/stocks/v1/exchanges',
    tags: ['us_stocks_all'],
    description:
      'US stock exchanges, trading venues, and reporting facilities including exchanges (NYSE, Nasdaq), Trade Reporting Facilities (TRF), Securities Information Processors (SIP), and OTC Reporting Facilities (ORF) for equity trading.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            acronym: v.optional(
              v.pipe(
                v.string(),
                v.description('Short acronym or abbreviation (may be null for some venues).'),
              ),
            ),
            id: v.pipe(
              v.string(),
              v.description('Numeric identifier for the trading venue or exchange.'),
            ),
            locale: v.pipe(v.string(), v.description('Geographic location code.')),
            mic: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the market (may be empty for some venues).',
                ),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'Full official name of the exchange, trading venue, or reporting facility.',
              ),
            ),
            operating_mic: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Operating Market Identifier Code - identifies the specific operating entity or parent organization.',
                ),
              ),
            ),
            participant_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Single-character participant identifier used in market data feeds and trade reporting.',
                ),
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                "Type of trading venue: 'exchange' for stock exchanges, 'TRF' for Trade Reporting Facilities, 'SIP' for Securities Information Processors, 'ORF' for OTC Reporting Facility.",
              ),
            ),
            url: v.optional(
              v.pipe(
                v.string(),
                v.description('Official website URL of the organization operating the venue.'),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksV1ShortInterest = os
  .route({
    method: 'GET',
    path: '/stocks/v1/short-interest',
    tags: ['reference'],
    description:
      'Comprehensive FINRA short interest data that tracks the short selling metrics for securities on a specific settlement date.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      days_to_cover: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'days_to_cover.any_of': v.optional(v.string()),
      'days_to_cover.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'days_to_cover.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'days_to_cover.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'days_to_cover.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      settlement_date: v.optional(v.string()),
      'settlement_date.any_of': v.optional(v.string()),
      'settlement_date.gt': v.optional(v.string()),
      'settlement_date.gte': v.optional(v.string()),
      'settlement_date.lt': v.optional(v.string()),
      'settlement_date.lte': v.optional(v.string()),
      avg_daily_volume: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'avg_daily_volume.any_of': v.optional(v.string()),
      'avg_daily_volume.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'avg_daily_volume.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'avg_daily_volume.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'avg_daily_volume.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            avg_daily_volume: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The average daily trading volume for the stock over a specified period, typically used to contextualize short interest.',
              ),
            ),
            days_to_cover: v.pipe(
              v.number(),
              v.description(
                'Calculated as short_interest divided by avg_daily_volume, representing the estimated number of days it would take to cover all short positions based on average trading volume.',
              ),
            ),
            settlement_date: v.pipe(
              v.string(),
              v.description(
                'The date (formatted as YYYY-MM-DD) on which the short interest data is considered settled, typically based on exchange reporting schedules.',
              ),
            ),
            short_interest: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The total number of shares that have been sold short but have not yet been covered or closed out.',
                ),
              ),
            ),
            ticker: v.optional(
              v.pipe(v.string(), v.description('The primary ticker symbol for the stock.')),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksV1ShortVolume = os
  .route({
    method: 'GET',
    path: '/stocks/v1/short-volume',
    tags: ['reference'],
    description:
      'Contains short selling volume for different stock tickers, capturing total trading volume, short sale details, and breakdown by different trading platforms.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      date: v.optional(v.string()),
      'date.any_of': v.optional(v.string()),
      'date.gt': v.optional(v.string()),
      'date.gte': v.optional(v.string()),
      'date.lt': v.optional(v.string()),
      'date.lte': v.optional(v.string()),
      short_volume_ratio: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'short_volume_ratio.any_of': v.optional(v.string()),
      'short_volume_ratio.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'short_volume_ratio.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'short_volume_ratio.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'short_volume_ratio.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            adf_short_volume: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Short volume reported via the Alternative Display Facility (ADF), excluding exempt volume.',
                ),
              ),
            ),
            adf_short_volume_exempt: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Short volume reported via ADF that was marked as exempt.'),
              ),
            ),
            date: v.pipe(
              v.string(),
              v.description('The date of trade activity reported in the format YYYY-MM-DD'),
            ),
            exempt_volume: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Portion of short volume that was marked as exempt from regulation SHO.',
                ),
              ),
            ),
            nasdaq_carteret_short_volume: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  "Short volume reported from Nasdaq's Carteret facility, excluding exempt volume.",
                ),
              ),
            ),
            nasdaq_carteret_short_volume_exempt: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Short volume from Nasdaq Carteret that was marked as exempt.'),
              ),
            ),
            nasdaq_chicago_short_volume: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  "Short volume reported from Nasdaq's Chicago facility, excluding exempt volume.",
                ),
              ),
            ),
            nasdaq_chicago_short_volume_exempt: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Short volume from Nasdaq Chicago that was marked as exempt.'),
              ),
            ),
            non_exempt_volume: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Portion of short volume that was not exempt from regulation SHO (i.e., short_volume - exempt_volume).',
                ),
              ),
            ),
            nyse_short_volume: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Short volume reported from NYSE facilities, excluding exempt volume.',
                ),
              ),
            ),
            nyse_short_volume_exempt: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Short volume from NYSE facilities that was marked as exempt.'),
              ),
            ),
            short_volume: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Total number of shares sold short across all venues for the ticker on the given date.',
                ),
              ),
            ),
            short_volume_ratio: v.optional(
              v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'The percentage of total volume that was sold short. Calculated as (short_volume / total_volume) * 100.',
                ),
              ),
            ),
            ticker: v.optional(
              v.pipe(v.string(), v.description('The primary ticker symbol for the stock.')),
            ),
            total_volume: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Total reported volume across all venues for the ticker on the given date.',
                ),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksV1Splits = os
  .route({
    method: 'GET',
    path: '/stocks/v1/splits',
    tags: ['us_stocks_reference'],
    description:
      'Contains historical stock split and reverse split events for US equities with historical adjustment factors for price normalization.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      execution_date: v.optional(v.string()),
      'execution_date.gt': v.optional(v.string()),
      'execution_date.gte': v.optional(v.string()),
      'execution_date.lt': v.optional(v.string()),
      'execution_date.lte': v.optional(v.string()),
      adjustment_type: v.optional(v.picklist(['forward_split', 'reverse_split', 'stock_dividend'])),
      'adjustment_type.any_of': v.optional(
        v.picklist(['forward_split', 'reverse_split', 'stock_dividend']),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'execution_date.desc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            adjustment_type: v.pipe(
              v.string(),
              v.description(
                'Classification of the share-change event. Possible values include: forward_split (share count increases), reverse_split (share count decreases), stock_dividend (shares issued as a dividend)',
              ),
            ),
            execution_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description(
                  'Date when the stock split takes effect. The adjustment is applied overnight. On the prior trading day, the post-market session is the last session that shows pre-split prices. On the execution date, all trading is already adjusted for the split. This includes the pre-market session.',
                ),
              ),
            ),
            historical_adjustment_factor: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Cumulative adjustment factor used to offset split effects on historical prices. To adjust a historical price for splits: for a price on date D, find the first split whose `execution_date` is after date D and multiply the unadjusted price by the `historical_adjustment_factor`.',
                ),
              ),
            ),
            id: v.optional(
              v.pipe(v.string(), v.description('Unique identifier for each stock split event')),
            ),
            split_from: v.optional(
              v.pipe(v.number(), v.description('Denominator of the split ratio (old shares)')),
            ),
            split_to: v.optional(
              v.pipe(v.number(), v.description('Numerator of the split ratio (new shares)')),
            ),
            ticker: v.optional(
              v.pipe(
                v.string(),
                v.description('Stock symbol for the company that executed the split'),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStocksVXFloat = os
  .route({
    method: 'GET',
    path: '/stocks/vX/float',
    tags: ['reference'],
    description:
      'Contains free float data for US-listed securities, showing the most recent available number of shares available for public trading and the percentage of total shares outstanding.',
    successDescription: 'A list of results.',
  })
  .input(
    v.object({
      ticker: v.optional(v.string()),
      'ticker.any_of': v.optional(v.string()),
      'ticker.gt': v.optional(v.string()),
      'ticker.gte': v.optional(v.string()),
      'ticker.lt': v.optional(v.string()),
      'ticker.lte': v.optional(v.string()),
      free_float_percent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'free_float_percent.gt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'free_float_percent.gte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'free_float_percent.lt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'free_float_percent.lte': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'ticker.asc')),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.partial(
            v.object({
              effective_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The effective date of the free float measurement.'),
              ),
              free_float: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  "Number of shares freely tradable in the market. Free float shares represent the portion of a company's outstanding shares that is freely tradable in the market, excluding any holdings considered strategic, controlling, or long term. This excludes insiders, directors, founders, 5 percent plus shareholders, cross holdings, government stakes except pensions, restricted or locked up shares, employee plans, and any entities with board influence, leaving only shares that are genuinely available for public trading.",
                ),
              ),
              free_float_percent: v.pipe(
                v.number(),
                v.description(
                  'Percentage of total shares outstanding that are available for public trading, rounded to two decimal places.',
                ),
              ),
              ticker: v.pipe(v.string(), v.description('The primary ticker symbol for the stock.')),
            }),
          ),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

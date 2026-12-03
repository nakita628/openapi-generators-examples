import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tmxRouter = t.router({
  getTmxV1CorporateEvents: t.procedure
    .input(
      v.object({
        date: v.optional(v.string()),
        'date.any_of': v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
        type: v.optional(v.string()),
        'type.any_of': v.optional(v.string()),
        'type.gt': v.optional(v.string()),
        'type.gte': v.optional(v.string()),
        'type.lt': v.optional(v.string()),
        'type.lte': v.optional(v.string()),
        status: v.optional(v.string()),
        'status.any_of': v.optional(v.string()),
        'status.gt': v.optional(v.string()),
        'status.gte': v.optional(v.string()),
        'status.lt': v.optional(v.string()),
        'status.lte': v.optional(v.string()),
        ticker: v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        isin: v.optional(v.string()),
        'isin.any_of': v.optional(v.string()),
        'isin.gt': v.optional(v.string()),
        'isin.gte': v.optional(v.string()),
        'isin.lt': v.optional(v.string()),
        'isin.lte': v.optional(v.string()),
        trading_venue: v.optional(v.string()),
        'trading_venue.any_of': v.optional(v.string()),
        'trading_venue.gt': v.optional(v.string()),
        'trading_venue.gte': v.optional(v.string()),
        'trading_venue.lt': v.optional(v.string()),
        'trading_venue.lte': v.optional(v.string()),
        tmx_company_id: v.optional(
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
        ),
        'tmx_company_id.gt': v.optional(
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
        ),
        'tmx_company_id.gte': v.optional(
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
        ),
        'tmx_company_id.lt': v.optional(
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
        ),
        'tmx_company_id.lte': v.optional(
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
        ),
        tmx_record_id: v.optional(v.string()),
        'tmx_record_id.any_of': v.optional(v.string()),
        'tmx_record_id.gt': v.optional(v.string()),
        'tmx_record_id.gte': v.optional(v.string()),
        'tmx_record_id.lt': v.optional(v.string()),
        'tmx_record_id.lte': v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)), 100),
        sort: v.optional(v.string(), 'date.desc'),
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
                company_name: v.pipe(v.string(), v.description('Full name of the company.')),
                date: v.pipe(
                  v.string(),
                  v.description('Scheduled date of the corporate event, formatted as YYYY-MM-DD.'),
                ),
                isin: v.pipe(
                  v.string(),
                  v.description(
                    "Standard international identifier for the company's common stock.",
                  ),
                ),
                name: v.pipe(v.string(), v.description('Name or title of the event.')),
                status: v.pipe(
                  v.string(),
                  v.description(
                    'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
                  ),
                ),
                ticker: v.pipe(v.string(), v.description("The company's stock symbol.")),
                tmx_company_id: v.pipe(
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
                  v.description('Unique numeric identifier for the company used by TMX.'),
                ),
                tmx_record_id: v.pipe(
                  v.string(),
                  v.description(
                    'The unique alphanumeric identifier for the event record used by TMX.',
                  ),
                ),
                trading_venue: v.pipe(
                  v.string(),
                  v.description(
                    "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'URL linking to the primary public source of the event announcement, if available.',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

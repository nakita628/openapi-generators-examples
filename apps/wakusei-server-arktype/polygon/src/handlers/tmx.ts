import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTmxV1CorporateEvents = os
  .route({
    method: 'GET',
    path: '/tmx/v1/corporate-events',
    tags: ['tmx'],
    description:
      'Contains corporate events and announcements for publicly traded companies, including earnings releases, conferences, dividends, and business updates sourced from TMX.',
    successDescription: 'A list of results.',
  })
  .input(
    type({
      'date?': type('string'),
      'date.any_of?': type('string'),
      'date.gt?': type('string'),
      'date.gte?': type('string'),
      'date.lt?': type('string'),
      'date.lte?': type('string'),
      'type?': type('string'),
      'type.any_of?': type('string'),
      'type.gt?': type('string'),
      'type.gte?': type('string'),
      'type.lt?': type('string'),
      'type.lte?': type('string'),
      'status?': type('string'),
      'status.any_of?': type('string'),
      'status.gt?': type('string'),
      'status.gte?': type('string'),
      'status.lt?': type('string'),
      'status.lte?': type('string'),
      'ticker?': type('string'),
      'ticker.any_of?': type('string'),
      'ticker.gt?': type('string'),
      'ticker.gte?': type('string'),
      'ticker.lt?': type('string'),
      'ticker.lte?': type('string'),
      'isin?': type('string'),
      'isin.any_of?': type('string'),
      'isin.gt?': type('string'),
      'isin.gte?': type('string'),
      'isin.lt?': type('string'),
      'isin.lte?': type('string'),
      'trading_venue?': type('string'),
      'trading_venue.any_of?': type('string'),
      'trading_venue.gt?': type('string'),
      'trading_venue.gte?': type('string'),
      'trading_venue.lt?': type('string'),
      'trading_venue.lte?': type('string'),
      'tmx_company_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_record_id?': type('string'),
      'tmx_record_id.any_of?': type('string'),
      'tmx_record_id.gt?': type('string'),
      'tmx_record_id.gte?': type('string'),
      'tmx_record_id.lt?': type('string'),
      'tmx_record_id.lte?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'company_name?': type('string').describe('Full name of the company.'),
          'date?': type('string').describe(
            'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
          ),
          'isin?': type('string').describe(
            "Standard international identifier for the company's common stock.",
          ),
          'name?': type('string').describe('Name or title of the event.'),
          'status?': type('string').describe(
            'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
          ),
          'ticker?': type('string').describe("The company's stock symbol."),
          'tmx_company_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique numeric identifier for the company used by TMX.'),
          'tmx_record_id?': type('string').describe(
            'The unique alphanumeric identifier for the event record used by TMX.',
          ),
          'trading_venue?': type('string').describe(
            "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
          ),
          'type?': type('string').describe(
            'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
          ),
          'url?': type('string').describe(
            'URL linking to the primary public source of the event announcement, if available.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

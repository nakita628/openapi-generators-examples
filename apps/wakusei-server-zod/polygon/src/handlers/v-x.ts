import { os } from '@orpc/server'
import * as z from 'zod'

export const getVXReferenceIpos = os
  .route({
    method: 'GET',
    path: '/vX/reference/ipos',
    tags: ['reference:stocks:ipos'],
    summary: 'IPOs',
    description:
      'The IPOs API provides access to detailed information about Initial Public Offerings (IPOs), including both upcoming and historical events. With this API, you can query for a comprehensive list of IPOs, along with key details such as the issuer name, ticker symbol, ISIN, IPO date, number of shares offered, expected price range, and final offering price. You can filter the results by status to focus on new, rumors, pending, historical, and more.',
    successDescription: 'A list of IPO events.',
  })
  .input(
    z.object({
      ticker: z.string().exactOptional(),
      us_code: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      listing_date: z.iso.date().exactOptional(),
      ipo_status: z
        .enum([
          'direct_listing_process',
          'history',
          'new',
          'pending',
          'postponed',
          'rumor',
          'withdrawn',
        ])
        .exactOptional(),
      'listing_date.gte': z.iso.date().exactOptional(),
      'listing_date.gt': z.iso.date().exactOptional(),
      'listing_date.lte': z.iso.date().exactOptional(),
      'listing_date.lt': z.iso.date().exactOptional(),
      order: z
        .enum(['asc', 'desc'])
        .default('desc')
        .meta({ examples: ['desc'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z
        .enum([
          'listing_date',
          'ticker',
          'last_updated',
          'security_type',
          'issuer_name',
          'currency_code',
          'isin',
          'us_code',
          'final_issue_price',
          'min_shares_offered',
          'max_shares_offered',
          'lowest_offer_price',
          'highest_offer_price',
          'total_offer_size',
          'shares_outstanding',
          'primary_exchange',
          'lot_size',
          'security_description',
          'ipo_status',
          'announced_date',
        ])
        .default('listing_date')
        .meta({ examples: ['listing_date'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
        .exactOptional(),
      request_id: z
        .string()
        .meta({ description: 'A request id assigned by the server.' })
        .exactOptional(),
      results: z
        .array(
          z.object({
            announced_date: z.iso
              .date()
              .meta({
                description: 'The date when the IPO event was announced.',
                examples: ['2023-01-01'],
              })
              .exactOptional(),
            currency_code: z
              .string()
              .meta({ description: 'Underlying currency of the security.', examples: ['USD'] })
              .exactOptional(),
            final_issue_price: z
              .float32()
              .meta({
                description:
                  'The price set by the company and its underwriters before the IPO goes live.',
                examples: [14.5],
              })
              .exactOptional(),
            highest_offer_price: z
              .float32()
              .meta({
                description:
                  'The highest price within the IPO price range that the company might use to price the shares.',
                examples: [20],
              })
              .exactOptional(),
            ipo_status: z
              .enum([
                'direct_listing_process',
                'history',
                'new',
                'pending',
                'postponed',
                'rumor',
                'withdrawn',
              ])
              .meta({
                description:
                  'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
                examples: ['history'],
              }),
            isin: z
              .string()
              .meta({
                description:
                  'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                examples: ['US0378331005'],
              })
              .exactOptional(),
            issuer_name: z
              .string()
              .meta({ description: 'Name of issuer.', examples: ['Apple Inc.'] }),
            last_updated: z.iso
              .date()
              .meta({
                description: 'The date when the IPO event was last modified.',
                examples: ['2023-01-02'],
              }),
            listing_date: z.iso
              .date()
              .meta({
                description: 'First trading date for the newly listed entity.',
                examples: ['2023-02-01'],
              })
              .exactOptional(),
            lot_size: z
              .number()
              .meta({
                description:
                  'The minimum number of shares that can be bought or sold in a single transaction.',
                examples: [100],
              })
              .exactOptional(),
            lowest_offer_price: z
              .float32()
              .meta({
                description:
                  'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                examples: [10],
              })
              .exactOptional(),
            max_shares_offered: z
              .number()
              .meta({
                description:
                  'The upper limit of the shares that the company is offering to investors.',
                examples: [1000],
              })
              .exactOptional(),
            min_shares_offered: z
              .number()
              .meta({
                description:
                  'The lower limit of shares that the company is willing to sell in the IPO.',
                examples: [1000],
              })
              .exactOptional(),
            primary_exchange: z
              .string()
              .meta({
                description:
                  'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                examples: ['XNAS'],
              })
              .exactOptional(),
            security_description: z
              .string()
              .meta({
                description: 'Description of the security.',
                examples: ['Ordinary Shares - Class A'],
              })
              .exactOptional(),
            security_type: z
              .string()
              .meta({
                description:
                  'The classification of the stock. For example, "CS" stands for Common Stock.',
                examples: ['CS'],
              }),
            shares_outstanding: z
              .number()
              .meta({
                description:
                  'The total number of shares that the company has issued and are held by investors.',
                examples: [1000000],
              })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The ticker symbol of the IPO event.', examples: ['TSLA'] }),
            total_offer_size: z
              .float32()
              .meta({
                description: 'The total amount raised by the company for IPO.',
                examples: [1000000],
              })
              .exactOptional(),
            us_code: z
              .string()
              .meta({
                description:
                  'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
                examples: [37833100],
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: "The status of this request's response." })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVXReferenceTickersIdEvents = os
  .route({
    method: 'GET',
    path: '/vX/reference/tickers/{id}/events',
    tags: ['reference:tickers:get'],
    summary: 'Ticker Events',
    description:
      'Get a timeline of events for the entity associated with the given ticker, CUSIP, or Composite FIGI.',
    successDescription: 'Ticker Events.',
  })
  .input(z.object({ id: z.string(), types: z.string().exactOptional() }))
  .output(
    z.object({
      request_id: z
        .string()
        .meta({ description: 'A request id assigned by the server.' })
        .exactOptional(),
      results: z
        .object({
          events: z
            .array(
              z.xor([
                z.object({
                  date: z.iso.date().meta({ description: 'The date the event took place' }),
                  event_type: z
                    .string()
                    .meta({ description: 'The type of historical event for the asset' }),
                  ticker_change: z
                    .object({
                      ticker: z.string().meta({ description: 'A ticker symbol' }).exactOptional(),
                    })
                    .meta({ description: 'Details about a ticker change' })
                    .exactOptional(),
                }),
              ]),
            )
            .meta({ description: 'An array of event containing the requested data.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the asset.' }).exactOptional(),
        })
        .meta({ description: 'Contains the requested event data for the specified ticker.' })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: "The status of this request's response." })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

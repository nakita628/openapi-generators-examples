import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BetHistoryResponseSchema,
  BetPlacedResponseSchema,
  BetSchema,
  BetSlipResponseSchema,
  CashInResponseSchema,
  FreeBetSchema,
  LegSchema,
} from './components'

export const contract = {
  postBetComplex: oc
    .route({
      method: 'POST',
      path: '/bet/complex',
      tags: ['Bets'],
      summary: 'Places a multiple or a complex bet.',
      description: 'Places a multiple or a complex bet.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        bets: z.array(BetSchema).meta({ description: 'A collection of bets' }).exactOptional(),
      }),
    )
    .output(BetPlacedResponseSchema),
  postBetSingle: oc
    .route({
      method: 'POST',
      path: '/bet/single',
      tags: ['Bets'],
      summary: 'Places a single bet',
      description:
        'Places a single bet. When placing a single bet using live inplay bets, the system might generate a bet delay to allow a time margin to negate the effects of major changes (for example, goals) to the market. Note that the amount of bet delay will vary by category and event type. A delayedBetId will be recieved that can be used to resubmit the bet.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        delayedBetId: z
          .string()
          .meta({ description: 'The delayed bet identifier' })
          .exactOptional(),
        freeBetId: z
          .string()
          .meta({
            description: 'The ID number of the free bet token if used in conjunction with this bet',
          })
          .exactOptional(),
        priceDen: z
          .int()
          .meta({
            description:
              'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
          })
          .exactOptional(),
        priceNum: z
          .int()
          .meta({
            description:
              'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
          })
          .exactOptional(),
        priceType: z
          .string()
          .regex(/^(L|S|G)$/)
          .meta({
            description:
              'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
          }),
        selectionId: z
          .string()
          .regex(/^(OB_OU\d+)$/)
          .meta({ description: 'The unique ID for the selection of the bet' }),
        stake: z.number().meta({ description: 'The amount of the stake placed on the bet' }),
        type: z
          .string()
          .regex(/^(W|E)$/)
          .meta({
            description:
              'The type of bet placed. Can be one of the following: W - Win or E- EachWay',
          }),
      }),
    )
    .output(BetPlacedResponseSchema),
  postBetslips: oc
    .route({
      method: 'POST',
      path: '/betslips',
      tags: ['Bets'],
      description:
        'Organises the betslip when one or more selections are made. It returns a bet slip structure organised by betting opportunities.',
    })
    .input(
      z.object({ expanded: z.string().exactOptional(), legs: z.array(LegSchema).exactOptional() }),
    )
    .output(BetSlipResponseSchema),
  getFreebets: oc
    .route({
      method: 'GET',
      path: '/freebets',
      tags: ['Bets'],
      summary: 'Returns available free bets',
      description: 'Retrieves the current free bets available for a customer.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(FreeBetSchema),
  getHistory: oc
    .route({
      method: 'GET',
      path: '/history',
      tags: ['Bets'],
      summary: 'Retrieves the customer’s bet history.',
      description:
        'Retrieves the customer’s bet history. Options are available to organise the history in terms of date, bet type and settled and unsettled bets. The maximum number of bets and bet history pages retrieved can also be set.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        dateFrom: z.string().regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        dateTo: z.string().regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('transDateTime,asc').exactOptional(),
        settled: z.stringbool().exactOptional(),
      }),
    )
    .output(BetHistoryResponseSchema),
  putBetIdCashin: oc
    .route({
      method: 'PUT',
      path: '/{betId}/cashin',
      tags: ['Bets'],
      summary:
        'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer',
      description:
        'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer. If the customers monitor bets they can cash in a bet at any point before the event ends.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        betId: z.string(),
        cashInValue: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        cashinBetDelayId: z.string(),
      }),
    )
    .output(CashInResponseSchema),
}

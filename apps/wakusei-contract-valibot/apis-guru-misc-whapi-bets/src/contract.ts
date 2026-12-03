import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        bets: v.optional(v.pipe(v.array(BetSchema), v.description('A collection of bets'))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        delayedBetId: v.optional(v.pipe(v.string(), v.description('The delayed bet identifier'))),
        freeBetId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID number of the free bet token if used in conjunction with this bet',
            ),
          ),
        ),
        priceDen: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
            ),
          ),
        ),
        priceNum: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
            ),
          ),
        ),
        priceType: v.pipe(
          v.pipe(v.string(), v.regex(/^(L|S|G)$/)),
          v.description(
            'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
          ),
        ),
        selectionId: v.pipe(
          v.pipe(v.string(), v.regex(/^(OB_OU\d+)$/)),
          v.description('The unique ID for the selection of the bet'),
        ),
        stake: v.pipe(v.number(), v.description('The amount of the stake placed on the bet')),
        type: v.pipe(
          v.pipe(v.string(), v.regex(/^(W|E)$/)),
          v.description(
            'The type of bet placed. Can be one of the following: W - Win or E- EachWay',
          ),
        ),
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
    .input(v.object({ expanded: v.optional(v.string()), legs: v.optional(v.array(LegSchema)) }))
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        dateFrom: v.pipe(
          v.string(),
          v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        ),
        dateTo: v.pipe(
          v.string(),
          v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        page: v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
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
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        sort: v.optional(v.optional(v.string(), 'transDateTime,asc')),
        settled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        betId: v.string(),
        cashInValue: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        cashinBetDelayId: v.string(),
      }),
    )
    .output(CashInResponseSchema),
}

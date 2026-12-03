import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'exclude?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'bets?': type(BetSchema).array().describe('A collection of bets'),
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
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'exclude?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'delayedBetId?': type('string').describe('The delayed bet identifier'),
        'freeBetId?': type('string').describe(
          'The ID number of the free bet token if used in conjunction with this bet',
        ),
        'priceDen?': type('number.integer').describe(
          'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
        ),
        'priceNum?': type('number.integer').describe(
          'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
        ),
        priceType: type('string')
          .and(/^(L|S|G)$/)
          .describe(
            'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
          ),
        selectionId: type('string')
          .and(/^(OB_OU\d+)$/)
          .describe('The unique ID for the selection of the bet'),
        stake: type('number').describe('The amount of the stake placed on the bet'),
        type: type('string')
          .and(/^(W|E)$/)
          .describe('The type of bet placed. Can be one of the following: W - Win or E- EachWay'),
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
    .input(type({ 'expanded?': type('string'), 'legs?': type(LegSchema).array() }))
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
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'exclude?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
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
      type({
        dateFrom: type('string').and(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        dateTo: type('string').and(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'exclude?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type('string'),
        'settled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        betId: type('string'),
        cashInValue: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        cashinBetDelayId: type('string'),
      }),
    )
    .output(CashInResponseSchema),
}

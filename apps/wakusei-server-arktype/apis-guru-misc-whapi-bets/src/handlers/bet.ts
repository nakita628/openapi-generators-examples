import { os } from '@orpc/server'
import { type } from 'arktype'
import { BetPlacedResponseSchema, BetSchema } from '../components'

export const postBetComplex = os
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
  .output(BetPlacedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetSingle = os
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
  .output(BetPlacedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

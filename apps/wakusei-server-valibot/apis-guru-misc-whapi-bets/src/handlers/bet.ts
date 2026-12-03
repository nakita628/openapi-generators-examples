import { os } from '@orpc/server'
import * as v from 'valibot'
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
          v.description('The ID number of the free bet token if used in conjunction with this bet'),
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
        v.description('The type of bet placed. Can be one of the following: W - Win or E- EachWay'),
      ),
    }),
  )
  .output(BetPlacedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

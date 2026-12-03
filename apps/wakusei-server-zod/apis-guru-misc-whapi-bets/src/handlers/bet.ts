import { os } from '@orpc/server'
import * as z from 'zod'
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
      delayedBetId: z.string().meta({ description: 'The delayed bet identifier' }).exactOptional(),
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
          description: 'The type of bet placed. Can be one of the following: W - Win or E- EachWay',
        }),
    }),
  )
  .output(BetPlacedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

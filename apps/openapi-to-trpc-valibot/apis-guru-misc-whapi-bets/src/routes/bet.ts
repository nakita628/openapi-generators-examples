import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BetPlacedResponseSchema, BetSchema } from '../components'

const t = initTRPC.create()

export const betRouter = t.router({
  postBetComplex: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.array(v.string()),
          include: v.array(v.string()),
          exclude: v.array(v.string()),
          bets: v.pipe(v.array(BetSchema), v.description('A collection of bets')),
        }),
      ),
    )
    .output(BetPlacedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetSingle: t.procedure
    .input(
      v.object({
        fields: v.optional(v.array(v.string())),
        include: v.optional(v.array(v.string())),
        exclude: v.optional(v.array(v.string())),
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
    .output(BetPlacedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

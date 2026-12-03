import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BetPlacedResponseSchema, BetSchema } from '../components'

const t = initTRPC.create()

export const betRouter = t.router({
  postBetComplex: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        bets: z.array(BetSchema).meta({ description: 'A collection of bets' }).exactOptional(),
      }),
    )
    .output(BetPlacedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetSingle: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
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
    .output(BetPlacedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

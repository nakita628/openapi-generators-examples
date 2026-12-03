import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BetPlacedResponseSchema, BetSchema } from '../components'

const t = initTRPC.create()

export const betRouter = t.router({
  postBetComplex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          bets: Schema.optionalKey(
            Schema.Array(BetSchema).annotate({ description: 'A collection of bets' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetPlacedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetSingle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          delayedBetId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The delayed bet identifier' }),
          ),
          freeBetId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID number of the free bet token if used in conjunction with this bet',
            }),
          ),
          priceDen: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
            }),
          ),
          priceNum: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
            }),
          ),
          priceType: Schema.String.check(Schema.isPattern(/^(L|S|G)$/)).annotate({
            description:
              'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
          }),
          selectionId: Schema.String.check(Schema.isPattern(/^(OB_OU\d+)$/)).annotate({
            description: 'The unique ID for the selection of the bet',
          }),
          stake: Schema.Number.annotate({
            description: 'The amount of the stake placed on the bet',
          }),
          type: Schema.String.check(Schema.isPattern(/^(W|E)$/)).annotate({
            description:
              'The type of bet placed. Can be one of the following: W - Win or E- EachWay',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetPlacedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

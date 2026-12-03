import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CardDeletionSchema,
  CardDescriptionSchema,
  CardEditableSchema,
  CardIdSchema,
} from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCards: t.procedure.input(Schema.toStandardSchemaV1(CardEditableSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsCardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_id: CardIdSchema,
          description: Schema.optionalKey(CardDescriptionSchema),
          auto_reorder: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Allows for auto reordering' }),
          ),
          reorder_quantity: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(10000),
              Schema.isLessThanOrEqualTo(10000000),
            ).annotate({
              description:
                'The quantity of items to be reordered (only required when auto_reorder is true).',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsCardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema })))
    .output(Schema.toStandardSchemaV1(CardDeletionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsCardIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_id: CardIdSchema,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsCardIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_id: CardIdSchema,
          quantity: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(10000),
            Schema.isLessThanOrEqualTo(10000000),
          ).annotate({ description: 'The quantity of cards in the order (minimum 10,000).' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

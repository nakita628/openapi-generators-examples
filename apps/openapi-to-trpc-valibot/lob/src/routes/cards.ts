import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCards: t.procedure.input(CardEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsCardId: t.procedure.input(v.object({ card_id: CardIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCardsCardId: t.procedure
    .input(
      v.object({
        card_id: CardIdSchema,
        description: v.optional(CardDescriptionSchema),
        auto_reorder: v.optional(v.pipe(v.boolean(), v.description('Allows for auto reordering'))),
        reorder_quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(10000), v.maxValue(10000000)),
            v.description(
              'The quantity of items to be reordered (only required when auto_reorder is true).',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsCardId: t.procedure
    .input(v.object({ card_id: CardIdSchema }))
    .output(CardDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsCardIdOrders: t.procedure
    .input(
      v.object({
        card_id: CardIdSchema,
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsCardIdOrders: t.procedure
    .input(
      v.object({
        card_id: CardIdSchema,
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(10000000)),
          v.description('The quantity of cards in the order (minimum 10,000).'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.xor([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCards: t.procedure.input(CardEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsCardId: t.procedure.input(z.object({ card_id: CardIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCardsCardId: t.procedure
    .input(
      z.object({
        card_id: CardIdSchema,
        description: CardDescriptionSchema.exactOptional(),
        auto_reorder: z
          .boolean()
          .meta({ description: 'Allows for auto reordering' })
          .exactOptional(),
        reorder_quantity: z
          .number()
          .min(10000)
          .max(10000000)
          .meta({
            description:
              'The quantity of items to be reordered (only required when auto_reorder is true).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsCardId: t.procedure
    .input(z.object({ card_id: CardIdSchema }))
    .output(CardDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsCardIdOrders: t.procedure
    .input(
      z.object({
        card_id: CardIdSchema,
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsCardIdOrders: t.procedure
    .input(
      z.object({
        card_id: CardIdSchema,
        quantity: z
          .int()
          .min(10000)
          .max(10000000)
          .meta({ description: 'The quantity of cards in the order (minimum 10,000).' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

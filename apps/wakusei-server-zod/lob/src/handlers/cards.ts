import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CardDeletionSchema,
  CardDescriptionSchema,
  CardEditableSchema,
  CardIdSchema,
} from '../components'

export const getCards = os
  .route({
    method: 'GET',
    path: '/cards',
    tags: ['Cards'],
    summary: 'List',
    description:
      'Returns a list of your cards. The cards are returned sorted by creation date, with the most recently created addresses appearing first.',
    successDescription: 'Returns a list of card objects',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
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
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCards = os
  .route({
    method: 'POST',
    path: '/cards',
    tags: ['Cards'],
    summary: 'Create',
    description: 'Creates a new card given information',
    successDescription: 'Card created successfully',
  })
  .input(CardEditableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsCardId = os
  .route({
    method: 'GET',
    path: '/cards/{card_id}',
    tags: ['Cards'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing card. You need only supply the unique customer identifier that was returned upon card creation.',
    successDescription: 'Returns a card object',
  })
  .input(z.object({ card_id: CardIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsCardId = os
  .route({
    method: 'POST',
    path: '/cards/{card_id}',
    tags: ['Cards'],
    summary: 'Update',
    description:
      'Update the details of an existing card. You need only supply the unique identifier that was returned upon card creation.',
    successDescription: 'Returns a card object',
  })
  .input(
    z.object({
      card_id: CardIdSchema,
      description: CardDescriptionSchema.exactOptional(),
      auto_reorder: z.boolean().meta({ description: 'Allows for auto reordering' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardsCardId = os
  .route({
    method: 'DELETE',
    path: '/cards/{card_id}',
    tags: ['Cards'],
    summary: 'Delete',
    description:
      'Delete an existing card. You need only supply the unique identifier that was returned upon card creation.',
    successDescription: 'Deleted the card',
  })
  .input(z.object({ card_id: CardIdSchema }))
  .output(CardDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsCardIdOrders = os
  .route({
    method: 'GET',
    path: '/cards/{card_id}/orders',
    tags: ['Card Orders'],
    summary: 'Retrieve',
    description: 'Retrieves the card orders associated with the given card id.',
    successDescription: 'Returns the card orders associated with the given card id',
  })
  .input(
    z.object({
      card_id: CardIdSchema,
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardsCardIdOrders = os
  .route({
    method: 'POST',
    path: '/cards/{card_id}/orders',
    tags: ['Card Orders'],
    summary: 'Create',
    description: 'Creates a new card order given information',
    successDescription: 'Card order created successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

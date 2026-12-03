import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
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
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ card_id: CardIdSchema }))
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
  .input(v.object({ card_id: CardIdSchema }))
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
    v.object({
      card_id: CardIdSchema,
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
    v.object({
      card_id: CardIdSchema,
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(10000000)),
        v.description('The quantity of cards in the order (minimum 10,000).'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

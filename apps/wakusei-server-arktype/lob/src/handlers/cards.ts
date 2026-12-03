import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'before/after?': type(
        type({
          'before?': type('string').describe(
            'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
          ),
          'after?': type('string').describe(
            'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
          ),
        }),
      ).and('unknown | unknown'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ card_id: CardIdSchema }))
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
    type({
      card_id: CardIdSchema,
      'description?': CardDescriptionSchema,
      'auto_reorder?': type('boolean').describe('Allows for auto reordering'),
      'reorder_quantity?': type('number >= 10000 & number <= 10000000').describe(
        'The quantity of items to be reordered (only required when auto_reorder is true).',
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
  .input(type({ card_id: CardIdSchema }))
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
    type({
      card_id: CardIdSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      card_id: CardIdSchema,
      quantity: type('number.integer >= 10000 & number.integer <= 10000000').describe(
        'The quantity of cards in the order (minimum 10,000).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

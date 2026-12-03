import { os } from '@orpc/server'
import { type } from 'arktype'

export const postConversationsConversationIdOffer = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/offer',
    tags: ['conversations'],
    summary: 'Make an offer to the other participant in the conversation',
    description: 'Make an offer to the other participant in the conversation',
    successStatus: 201,
  })
  .input(
    type({
      conversation_id: type('string'),
      'country_code?': type('string'),
      'layaway_terms_slug?': type('string'),
      'message?': type('string').describe('Message to include with counter offer'),
      'offer_items?': type(
        type({ listing_id: 'string', price: 'string', shipping_price: 'string' }),
      ).array(),
      'price?': type({
        amount: type('string').describe(
          'The amount of money being expressed, as a POSIX-compliant decimal number',
        ),
        currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
          'The currency the money will be expressed in',
        ),
      }),
      'quantity?': type('string'),
      'recipient_id?': type('string').describe(
        'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
      ),
      'region_code?': type('string'),
      'shipping_price?': type({
        amount: type('string').describe(
          'The amount of money being expressed, as a POSIX-compliant decimal number',
        ),
        currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
          'The currency the money will be expressed in',
        ),
      }).describe('Shipping price (sellers only)'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsIdOffer = os
  .route({
    method: 'POST',
    path: '/conversations/{id}/offer',
    tags: ['conversations'],
    summary: 'Make an offer to the other participant in the conversation',
    description: 'Make an offer to the other participant in the conversation',
    successStatus: 201,
  })
  .input(
    type({
      id: type('string'),
      'message?': type('string').describe('Message to include with counter offer'),
      price: type('string').describe('Offer price'),
      'shipping_price?': type('string').describe('Shipping price (sellers only)'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

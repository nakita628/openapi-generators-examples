import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      conversation_id: v.string(),
      country_code: v.optional(v.string()),
      layaway_terms_slug: v.optional(v.string()),
      message: v.optional(
        v.pipe(v.string(), v.description('Message to include with counter offer')),
      ),
      offer_items: v.optional(
        v.array(
          v.object({ listing_id: v.string(), price: v.string(), shipping_price: v.string() }),
        ),
      ),
      price: v.optional(
        v.object({
          amount: v.pipe(
            v.string(),
            v.description(
              'The amount of money being expressed, as a POSIX-compliant decimal number',
            ),
          ),
          currency: v.pipe(
            v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
            v.description('The currency the money will be expressed in'),
          ),
        }),
      ),
      quantity: v.optional(v.string()),
      recipient_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
          ),
        ),
      ),
      region_code: v.optional(v.string()),
      shipping_price: v.optional(
        v.pipe(
          v.object({
            amount: v.pipe(
              v.string(),
              v.description(
                'The amount of money being expressed, as a POSIX-compliant decimal number',
              ),
            ),
            currency: v.pipe(
              v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
              v.description('The currency the money will be expressed in'),
            ),
          }),
          v.description('Shipping price (sellers only)'),
        ),
      ),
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
    v.object({
      id: v.string(),
      message: v.optional(
        v.pipe(v.string(), v.description('Message to include with counter offer')),
      ),
      price: v.pipe(v.string(), v.description('Offer price')),
      shipping_price: v.optional(
        v.pipe(v.string(), v.description('Shipping price (sellers only)')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

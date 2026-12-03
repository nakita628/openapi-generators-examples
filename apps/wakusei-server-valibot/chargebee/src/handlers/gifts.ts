import { os } from '@orpc/server'
import * as v from 'valibot'
import { GiftSchema, InvoiceSchema, SubscriptionSchema } from '../components'

export const postGiftsCreateForItems = os
  .route({
    method: 'POST',
    path: '/gifts/create_for_items',
    tags: ['gifts'],
    summary: 'Create a gift subscription for items',
    description:
      'Create a gift subscription with items like plans, addons, or charges and gift it to an existing customer.\n',
  })
  .output(
    v.pipe(
      v.object({
        gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        invoice: v.optional(
          v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftsGiftIdCancel = os
  .route({
    method: 'POST',
    path: '/gifts/{gift-id}/cancel',
    tags: ['gifts'],
    summary: 'Cancel a gift',
    description:
      "This API allows to cancel gifts. Only gift in 'scheduled' and 'unclaimed' states can be cancelled.\n",
  })
  .input(v.object({ 'gift-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftsGiftIdUpdateGift = os
  .route({
    method: 'POST',
    path: '/gifts/{gift-id}/update_gift',
    tags: ['gifts'],
    summary: 'Update a gift',
    description:
      'Updates the attributes of a gift.  \n\n### Prerequisites \\& Constraints\n\n* The gift must be in the `scheduled` [status](/docs/api/gifts/gift-object#status).\n',
  })
  .input(v.object({ 'gift-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGifts = os
  .route({
    method: 'GET',
    path: '/gifts',
    tags: ['gifts'],
    summary: 'List gifts',
    description: 'Retrieves the list of gifts.\n',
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                v.description(
                  '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                v.description(
                  '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                v.description(
                  '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                v.description(
                  '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['claimed'], deprecated: false }),
        ),
      ),
      gift_receiver: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              email: v.pipe(
                v.partial(
                  v.object({
                    is: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    is_not: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    starts_with: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                ),
                v.description(
                  'Email of the receiver. All gift related emails are sent to this email.\n',
                ),
                v.metadata({ examples: ['john@test.com'], deprecated: false }),
              ),
              customer_id: v.pipe(
                v.partial(
                  v.object({
                    is: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    is_not: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    starts_with: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                ),
                v.description('Receiver customer id.\n'),
                v.metadata({ examples: ['1xRt6ifdr'], deprecated: false }),
              ),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      gifter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              customer_id: v.pipe(
                v.partial(
                  v.object({
                    is: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    is_not: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    starts_with: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                ),
                v.description('Gifter customer id.\n'),
                v.metadata({ examples: ['1xRt6ifdr'], deprecated: false }),
              ),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                gift: v.pipe(GiftSchema, v.description('Resource object representing gift')),
                subscription: v.pipe(
                  SubscriptionSchema,
                  v.description('Resource object representing subscription'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftsGiftId = os
  .route({
    method: 'GET',
    path: '/gifts/{gift-id}',
    tags: ['gifts'],
    summary: 'Retrieve a gift',
    description:
      "Retrieves a gift subscription. This API accepts the gift 'id' and returns the gift along with the subscription.\n",
  })
  .input(v.object({ 'gift-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftsGiftIdClaim = os
  .route({
    method: 'POST',
    path: '/gifts/{gift-id}/claim',
    tags: ['gifts'],
    summary: 'Claim a gift',
    description:
      "Claiming a gift will move the status to 'claimed'. Only gifts in 'unclaimed' state can be claimed.\n",
  })
  .input(v.object({ 'gift-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

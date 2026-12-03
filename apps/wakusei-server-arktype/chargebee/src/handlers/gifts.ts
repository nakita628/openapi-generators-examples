import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      gift: GiftSchema.describe('Resource object representing gift\n'),
      subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
      'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
    }),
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
  .input(type({ 'gift-id': type('string') }))
  .output(
    type({
      gift: GiftSchema.describe('Resource object representing gift\n'),
      subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
    }),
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
  .input(type({ 'gift-id': type('string') }))
  .output(
    type({
      gift: GiftSchema.describe('Resource object representing gift\n'),
      subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
    }),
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type("'scheduled' | 'unclaimed' | 'claimed' | 'cancelled' | 'expired'").describe(
            '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
          ),
          'is_not?': type(
            "'scheduled' | 'unclaimed' | 'claimed' | 'cancelled' | 'expired'",
          ).describe(
            '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
          ),
          'in?': type("'scheduled' | 'unclaimed' | 'claimed' | 'cancelled' | 'expired'").describe(
            '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
          ),
          'not_in?': type(
            "'scheduled' | 'unclaimed' | 'claimed' | 'cancelled' | 'expired'",
          ).describe(
            '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
          ),
        }),
      ),
      'gift_receiver?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'email?': type({
            'is?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'is_not?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'starts_with?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }).describe('Email of the receiver. All gift related emails are sent to this email.\n'),
          'customer_id?': type({
            'is?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'is_not?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'starts_with?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }).describe('Receiver customer id.\n'),
        }),
      ),
      'gifter?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'customer_id?': type({
            'is?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'is_not?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'starts_with?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }).describe('Gifter customer id.\n'),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          gift: GiftSchema.describe('Resource object representing gift'),
          subscription: SubscriptionSchema.describe('Resource object representing subscription'),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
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
  .input(type({ 'gift-id': type('string') }))
  .output(
    type({
      gift: GiftSchema.describe('Resource object representing gift\n'),
      subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
    }),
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
  .input(type({ 'gift-id': type('string') }))
  .output(
    type({
      gift: GiftSchema.describe('Resource object representing gift\n'),
      subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

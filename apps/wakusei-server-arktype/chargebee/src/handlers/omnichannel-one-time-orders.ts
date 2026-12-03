import { os } from '@orpc/server'
import { type } from 'arktype'
import { OmnichannelOneTimeOrderSchema } from '../components'

export const getOmnichannelOneTimeOrders = os
  .route({
    method: 'GET',
    path: '/omnichannel_one_time_orders',
    tags: ['omnichannel_one_time_orders'],
    summary: 'List omnichannel one time orders',
    description:
      'Returns a list of `omnichannel_one_time_order` objects. Filter by `customer_id` or `source` (`apple_app_store` / `google_play_store`).\n\nUse this together with [record a purchase](/docs/api/recorded_purchases/record-a-purchase) and webhook events such as `omnichannel_one_time_order_created` to reconcile one-time purchases.\n',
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
      'source?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type(
            "'apple_app_store' | 'google_play_store' | 'roku' | 'amazon_app_store'",
          ).describe(
            '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
          ),
          'is_not?': type(
            "'apple_app_store' | 'google_play_store' | 'roku' | 'amazon_app_store'",
          ).describe(
            '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
          ),
          'in?': type(
            "'apple_app_store' | 'google_play_store' | 'roku' | 'amazon_app_store'",
          ).describe(
            '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
          ),
          'not_in?': type(
            "'apple_app_store' | 'google_play_store' | 'roku' | 'amazon_app_store'",
          ).describe(
            '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
          ),
        }),
      ),
      'customer_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          omnichannel_one_time_order: OmnichannelOneTimeOrderSchema.describe(
            'Resource object representing omnichannel_one_time_order',
          ),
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

export const getOmnichannelOneTimeOrdersOmnichannelOneTimeOrderId = os
  .route({
    method: 'GET',
    path: '/omnichannel_one_time_orders/{omnichannel-one-time-order-id}',
    tags: ['omnichannel_one_time_orders'],
    summary: 'Retrieve a one time order',
    description:
      'Retrieves an `omnichannel_one_time_order` by its Chargebee `id`.\n\nYou can obtain the ID from:\n\n* A successful [record a purchase](/docs/api/recorded_purchases/record-a-purchase) response (`linked_omnichannel_one_time_orders`)\n* The [list omnichannel one-time orders](/docs/api/omnichannel_one_time_orders/list-omnichannel-one-time-orders) API\n* Omnichannel webhook events such as `omnichannel_one_time_order_created`\n',
  })
  .input(type({ 'omnichannel-one-time-order-id': type('string') }))
  .output(
    type({
      omnichannel_one_time_order: OmnichannelOneTimeOrderSchema.describe(
        'Resource object representing omnichannel_one_time_order\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { DisputeSchema } from '../components'

export const getDisputesDisputeId = os
  .route({
    method: 'GET',
    path: '/disputes/{dispute-id}',
    tags: ['disputes'],
    summary: 'Retrieve A Dispute',
    description:
      "Retrieves a dispute identified by its unique id.\n\nUse this operation to check the current [`status`](/docs/api/disputes/dispute-object#status) of a dispute, the amount under dispute, and the transaction and customer it relates to. To find disputes when you don't have the dispute id, use the [List disputes](/docs/api/disputes/list-disputes) operation.\n",
  })
  .input(type({ 'dispute-id': type('string') }))
  .output(type({ dispute: DisputeSchema.describe('Resource object representing dispute\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDisputes = os
  .route({
    method: 'GET',
    path: '/disputes',
    tags: ['disputes'],
    summary: 'List Disputes',
    description:
      'Lists the disputes raised against the transactions on your site, with the most recently created dispute first.\n\nUse the filter parameters to narrow the list to the disputes you want to act on. For example, filter on `status` to work through the disputes that are still open, or on `customer_id` to review every dispute raised by one customer.\n\nThis operation does not support a `sort_by` parameter. The results are always ordered by `created_at` in descending order.\n',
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
      'id?': type('unknown').pipe(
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
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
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
          'is?': type(
            "'initiated' | 'funds_withdrawn' | 'in_review' | 'cancelled' | 'lost' | 'won'",
          ).describe(
            "* `initiated` - The dispute has been raised by the cardholder and the funds are yet to be withdrawn.\n* `funds_withdrawn` - The gateway has withdrawn the disputed amount pending resolution.\n* `in_review` - Evidence has been submitted and the dispute is being reviewed.\n* `cancelled` - The dispute was withdrawn before it was resolved.\n* `lost` - The dispute was resolved in the cardholder's favour.\n* `won` - The dispute was resolved in the merchant's favour.",
          ),
          'is_not?': type(
            "'initiated' | 'funds_withdrawn' | 'in_review' | 'cancelled' | 'lost' | 'won'",
          ).describe(
            "* `initiated` - The dispute has been raised by the cardholder and the funds are yet to be withdrawn.\n* `funds_withdrawn` - The gateway has withdrawn the disputed amount pending resolution.\n* `in_review` - Evidence has been submitted and the dispute is being reviewed.\n* `cancelled` - The dispute was withdrawn before it was resolved.\n* `lost` - The dispute was resolved in the cardholder's favour.\n* `won` - The dispute was resolved in the merchant's favour.",
          ),
          'in?': type(
            "'initiated' | 'funds_withdrawn' | 'in_review' | 'cancelled' | 'lost' | 'won'",
          ).describe(
            "* `initiated` - The dispute has been raised by the cardholder and the funds are yet to be withdrawn.\n* `funds_withdrawn` - The gateway has withdrawn the disputed amount pending resolution.\n* `in_review` - Evidence has been submitted and the dispute is being reviewed.\n* `cancelled` - The dispute was withdrawn before it was resolved.\n* `lost` - The dispute was resolved in the cardholder's favour.\n* `won` - The dispute was resolved in the merchant's favour.",
          ),
          'not_in?': type(
            "'initiated' | 'funds_withdrawn' | 'in_review' | 'cancelled' | 'lost' | 'won'",
          ).describe(
            "* `initiated` - The dispute has been raised by the cardholder and the funds are yet to be withdrawn.\n* `funds_withdrawn` - The gateway has withdrawn the disputed amount pending resolution.\n* `in_review` - Evidence has been submitted and the dispute is being reviewed.\n* `cancelled` - The dispute was withdrawn before it was resolved.\n* `lost` - The dispute was resolved in the cardholder's favour.\n* `won` - The dispute was resolved in the merchant's favour.",
          ),
        }),
      ),
      'type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type("'chargeback' | 'inquiry'").describe(
            '* `chargeback` - A formal reversal of the payment raised through the card network.\n* `inquiry` - A pre-dispute inquiry raised by the issuer before a chargeback.',
          ),
          'is_not?': type("'chargeback' | 'inquiry'").describe(
            '* `chargeback` - A formal reversal of the payment raised through the card network.\n* `inquiry` - A pre-dispute inquiry raised by the issuer before a chargeback.',
          ),
          'in?': type("'chargeback' | 'inquiry'").describe(
            '* `chargeback` - A formal reversal of the payment raised through the card network.\n* `inquiry` - A pre-dispute inquiry raised by the issuer before a chargeback.',
          ),
          'not_in?': type("'chargeback' | 'inquiry'").describe(
            '* `chargeback` - A formal reversal of the payment raised through the card network.\n* `inquiry` - A pre-dispute inquiry raised by the issuer before a chargeback.',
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
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'transaction_id?': type('unknown').pipe(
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
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'amount?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
      ),
      'created_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({ dispute: DisputeSchema.describe('Resource object representing dispute') }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

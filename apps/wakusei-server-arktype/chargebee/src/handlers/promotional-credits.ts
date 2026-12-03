import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerSchema, PromotionalCreditSchema } from '../components'

export const getPromotionalCreditsAccountCreditId = os
  .route({
    method: 'GET',
    path: '/promotional_credits/{account-credit-id}',
    tags: ['promotional_credits'],
    summary: 'Retrieve a promotional credit',
    description:
      'This endpoint retrieves the promotional credit based on the promotional credit id\n',
  })
  .input(type({ 'account-credit-id': type('string') }))
  .output(
    type({
      promotional_credit: PromotionalCreditSchema.describe(
        'Resource object representing promotional_credit\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPromotionalCredits = os
  .route({
    method: 'GET',
    path: '/promotional_credits',
    tags: ['promotional_credits'],
    summary: 'List promotional credits',
    description: 'This endpoint lists the promotional credits set for a customer\n',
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
          'is?': type("'increment' | 'decrement'").describe(
            '* `increment` - Increment\n* `decrement` - Decrement',
          ),
          'is_not?': type("'increment' | 'decrement'").describe(
            '* `increment` - Increment\n* `decrement` - Decrement',
          ),
          'in?': type("'increment' | 'decrement'").describe(
            '* `increment` - Increment\n* `decrement` - Decrement',
          ),
          'not_in?': type("'increment' | 'decrement'").describe(
            '* `increment` - Increment\n* `decrement` - Decrement',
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
          promotional_credit: PromotionalCreditSchema.describe(
            'Resource object representing promotional_credit',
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

export const postPromotionalCreditsDeduct = os
  .route({
    method: 'POST',
    path: '/promotional_credits/deduct',
    tags: ['promotional_credits'],
    summary: 'Deduct promotional credits',
    description:
      "This API call can be used to deduct promotional credits for a customer. [Learn more about Promotional Credits](https://www.chargebee.com/docs/2.0/credit-notes.html#creating-promotional-credits).\n\nFor example, if a customer has a credit balance of $20, if you pass the **amount** as $5, then the customer's credit balance would become $15.\n\nIf you do not pass any amount as the input parameter then, it will deduct the whole available amount from the credit balance.\n",
  })
  .output(
    type({
      customer: CustomerSchema.describe('Resource object representing customer\n'),
      promotional_credit: PromotionalCreditSchema.describe(
        'Resource object representing promotional_credit\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPromotionalCreditsSet = os
  .route({
    method: 'POST',
    path: '/promotional_credits/set',
    tags: ['promotional_credits'],
    summary: 'Set promotional credits',
    description:
      'This API call can be used to set the promotional credits balance of a customer. [Learn more about Promotional Credits](https://www.chargebee.com/docs/2.0/credit-notes.html#creating-promotional-credits).\n\nFor example,\n\n* If a customer has a credit balance of $10 and if you would like to set the balance to $100, you could pass the **amount** as $100.\n* If a customer has a credit balance of $10 and if you would like to set the balance to $5, you could pass the **amount** as $5.\n* If a customer has a credit balance of $10 and if you would like to clear the balance, you could pass the **amount** as $0.\n',
  })
  .output(
    type({
      customer: CustomerSchema.describe('Resource object representing customer\n'),
      promotional_credit: PromotionalCreditSchema.describe(
        'Resource object representing promotional_credit\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPromotionalCreditsAdd = os
  .route({
    method: 'POST',
    path: '/promotional_credits/add',
    tags: ['promotional_credits'],
    summary: 'Add promotional credits',
    description:
      "This API call can be used to add promotional credits to a customer. [Learn more about Promotional Credits](https://www.chargebee.com/docs/2.0/credit-notes.html#creating-promotional-credits).\n\nFor example, if a customer has credits of $10, if you pass the **amount** as $10, then the customer's credit balance would become $20.\n",
  })
  .output(
    type({
      customer: CustomerSchema.describe('Resource object representing customer\n'),
      promotional_credit: PromotionalCreditSchema.describe(
        'Resource object representing promotional_credit\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

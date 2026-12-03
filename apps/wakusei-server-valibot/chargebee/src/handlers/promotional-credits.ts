import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ 'account-credit-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        promotional_credit: v.pipe(
          PromotionalCreditSchema,
          v.description('Resource object representing promotional_credit\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
      id: v.optional(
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
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.metadata({ examples: ['1bkfc8dw2o'], deprecated: false }),
        ),
      ),
      created_at: v.optional(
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
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      type: v.optional(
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
                v.picklist(['increment', 'decrement']),
                v.description('* `increment` - Increment\n* `decrement` - Decrement'),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['increment', 'decrement']),
                v.description('* `increment` - Increment\n* `decrement` - Decrement'),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['increment', 'decrement']),
                v.description('* `increment` - Increment\n* `decrement` - Decrement'),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['increment', 'decrement']),
                v.description('* `increment` - Increment\n* `decrement` - Decrement'),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['increment'], deprecated: false }),
        ),
      ),
      customer_id: v.optional(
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
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.metadata({ examples: ['4gkYnd21ouvW'], deprecated: false }),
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
                promotional_credit: v.pipe(
                  PromotionalCreditSchema,
                  v.description('Resource object representing promotional_credit'),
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
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        promotional_credit: v.pipe(
          PromotionalCreditSchema,
          v.description('Resource object representing promotional_credit\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        promotional_credit: v.pipe(
          PromotionalCreditSchema,
          v.description('Resource object representing promotional_credit\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        promotional_credit: v.pipe(
          PromotionalCreditSchema,
          v.description('Resource object representing promotional_credit\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

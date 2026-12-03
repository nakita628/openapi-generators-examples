import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'account-credit-id': z.string() }))
  .output(
    z
      .object({
        promotional_credit: PromotionalCreditSchema.meta({
          description: 'Resource object representing promotional_credit\n',
        }),
      })
      .meta({ examples: [null] }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1bkfc8dw2o'], deprecated: false }),
        )
        .exactOptional(),
      created_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1435054328'], deprecated: false }),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['increment', 'decrement'])
                .meta({
                  description: '* `increment` - Increment\n* `decrement` - Decrement',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['increment', 'decrement'])
                .meta({
                  description: '* `increment` - Increment\n* `decrement` - Decrement',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['increment', 'decrement'])
                .meta({
                  description: '* `increment` - Increment\n* `decrement` - Decrement',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['increment', 'decrement'])
                .meta({
                  description: '* `increment` - Increment\n* `decrement` - Decrement',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['increment'], deprecated: false }),
        )
        .exactOptional(),
      customer_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['4gkYnd21ouvW'], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                promotional_credit: PromotionalCreditSchema.meta({
                  description: 'Resource object representing promotional_credit',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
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
    z
      .object({
        customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        promotional_credit: PromotionalCreditSchema.meta({
          description: 'Resource object representing promotional_credit\n',
        }),
      })
      .meta({ examples: [null] }),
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
    z
      .object({
        customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        promotional_credit: PromotionalCreditSchema.meta({
          description: 'Resource object representing promotional_credit\n',
        }),
      })
      .meta({ examples: [null] }),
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
    z
      .object({
        customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        promotional_credit: PromotionalCreditSchema.meta({
          description: 'Resource object representing promotional_credit\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

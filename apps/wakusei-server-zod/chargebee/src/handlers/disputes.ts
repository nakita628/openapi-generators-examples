import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'dispute-id': z.string() }))
  .output(
    z
      .object({
        dispute: DisputeSchema.meta({ description: 'Resource object representing dispute\n' }),
      })
      .meta({ examples: [null] }),
  )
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
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['dspt_16BdDXSlbu4uV1Ee6'], deprecated: false }),
        )
        .exactOptional(),
      status: z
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
                .enum(['initiated', 'funds_withdrawn', 'in_review', 'cancelled', 'lost', 'won'])
                .meta({
                  description:
                    "* `initiated` - The dispute has been raised by the cardholder and the funds are yet to be withdrawn.\n* `funds_withdrawn` - The gateway has withdrawn the disputed amount pending resolution.\n* `in_review` - Evidence has been submitted and the dispute is being reviewed.\n* `cancelled` - The dispute was withdrawn before it was resolved.\n* `lost` - The dispute was resolved in the cardholder's favour.\n* `won` - The dispute was resolved in the merchant's favour.",
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['initiated', 'funds_withdrawn', 'in_review', 'cancelled', 'lost', 'won'])
                .meta({
                  description:
                    "* `initiated` - The dispute has been raised by the cardholder and the funds are yet to be withdrawn.\n* `funds_withdrawn` - The gateway has withdrawn the disputed amount pending resolution.\n* `in_review` - Evidence has been submitted and the dispute is being reviewed.\n* `cancelled` - The dispute was withdrawn before it was resolved.\n* `lost` - The dispute was resolved in the cardholder's favour.\n* `won` - The dispute was resolved in the merchant's favour.",
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['initiated', 'funds_withdrawn', 'in_review', 'cancelled', 'lost', 'won'])
                .meta({
                  description:
                    "* `initiated` - The dispute has been raised by the cardholder and the funds are yet to be withdrawn.\n* `funds_withdrawn` - The gateway has withdrawn the disputed amount pending resolution.\n* `in_review` - Evidence has been submitted and the dispute is being reviewed.\n* `cancelled` - The dispute was withdrawn before it was resolved.\n* `lost` - The dispute was resolved in the cardholder's favour.\n* `won` - The dispute was resolved in the merchant's favour.",
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['initiated', 'funds_withdrawn', 'in_review', 'cancelled', 'lost', 'won'])
                .meta({
                  description:
                    "* `initiated` - The dispute has been raised by the cardholder and the funds are yet to be withdrawn.\n* `funds_withdrawn` - The gateway has withdrawn the disputed amount pending resolution.\n* `in_review` - Evidence has been submitted and the dispute is being reviewed.\n* `cancelled` - The dispute was withdrawn before it was resolved.\n* `lost` - The dispute was resolved in the cardholder's favour.\n* `won` - The dispute was resolved in the merchant's favour.",
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['initiated'], deprecated: false }),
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
                .enum(['chargeback', 'inquiry'])
                .meta({
                  description:
                    '* `chargeback` - A formal reversal of the payment raised through the card network.\n* `inquiry` - A pre-dispute inquiry raised by the issuer before a chargeback.',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['chargeback', 'inquiry'])
                .meta({
                  description:
                    '* `chargeback` - A formal reversal of the payment raised through the card network.\n* `inquiry` - A pre-dispute inquiry raised by the issuer before a chargeback.',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['chargeback', 'inquiry'])
                .meta({
                  description:
                    '* `chargeback` - A formal reversal of the payment raised through the card network.\n* `inquiry` - A pre-dispute inquiry raised by the issuer before a chargeback.',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['chargeback', 'inquiry'])
                .meta({
                  description:
                    '* `chargeback` - A formal reversal of the payment raised through the card network.\n* `inquiry` - A pre-dispute inquiry raised by the issuer before a chargeback.',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['chargeback'], deprecated: false }),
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
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['4gmiXbsjdm'], deprecated: false }),
        )
        .exactOptional(),
      transaction_id: z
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
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['txn_16BdDXSlbu4uV1Ee6'], deprecated: false }),
        )
        .exactOptional(),
      amount: z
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
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              lt: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              lte: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              gt: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              gte: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[-?\d+,-?\d+\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1200'], deprecated: false }),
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
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                dispute: DisputeSchema.meta({
                  description: 'Resource object representing dispute',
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

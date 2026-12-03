import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionsPaymentPromiseSchema } from '../components'

export const getCollectionsPaymentPromises = os
  .route({
    method: 'GET',
    path: '/collections_payment_promises',
    tags: ['collections_payment_promises'],
    summary: 'List collections payment promises',
    description:
      'Lists collections payment promises. All filters are optional; without filters, promises are returned newest first.\n',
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
            })
            .meta({ examples: ['Azq8CVnhdtD7C1xD'], deprecated: false }),
        )
        .exactOptional(),
      invoice_id: z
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
            })
            .meta({ examples: ['inv_123'], deprecated: false }),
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
                .enum(['active', 'fulfilled', 'broken', 'cancelled'])
                .meta({
                  description:
                    '* `active` - active\n* `fulfilled` - fulfilled\n* `broken` - broken\n* `cancelled` - cancelled',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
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
                collections_payment_promise: CollectionsPaymentPromiseSchema.meta({
                  description: 'Resource object representing collections_payment_promise',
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

export const postCollectionsPaymentPromises = os
  .route({
    method: 'POST',
    path: '/collections_payment_promises',
    tags: ['collections_payment_promises'],
    summary: 'Create a collections payment promise',
    description:
      "Creates a collections payment promise that records a customer's commitment to pay by `promised_on`. The response is a list with one promise for each covered invoice.\n\nTo cover one invoice, pass `invoice_id` and an `amount` equal to that invoice's amount due. That invoice must not already have an active promise. Without `invoice_id`, open invoices are covered oldest due date first, and invoices that already have an active promise are skipped. `amount` must equal the combined amount due of the invoices covered in that order. Any other amount is rejected. If open invoices span more than one currency, pass `currency_code`.\n\nEach covered invoice's active reminder sequence is paused until you resume it. It does not resume when the promise ends. Without `invoice_id`, the request is rejected when the customer has more than 200 open invoices or active promises.\n",
  })
  .output(
    z
      .object({
        collections_payment_promises: z
          .array(
            CollectionsPaymentPromiseSchema.meta({
              description: 'Resource object representing collections_payment_promise',
            }),
          )
          .meta({
            description: 'One `collections_payment_promise` resource for each covered invoice.\n',
            examples: [null],
          }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancel = os
  .route({
    method: 'POST',
    path: '/collections_payment_promises/{collections-payment-promise-id}/cancel',
    tags: ['collections_payment_promises'],
    summary: 'Cancel a collections payment promise',
    description:
      "Cancels an active collections payment promise. Cancelling does not resume the invoice's reminder sequence.\n\nA promise can also end automatically. When the invoice is paid, the promise becomes `fulfilled` or `broken`. When the invoice is voided, written off, or deleted, the promise becomes `cancelled`.\n",
  })
  .input(z.object({ 'collections-payment-promise-id': z.string() }))
  .output(
    z
      .object({
        collections_payment_promise: CollectionsPaymentPromiseSchema.meta({
          description: 'The updated `collections_payment_promise` resource.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsPaymentPromisesCollectionsPaymentPromiseId = os
  .route({
    method: 'GET',
    path: '/collections_payment_promises/{collections-payment-promise-id}',
    tags: ['collections_payment_promises'],
    summary: 'Retrieve a payment promise',
    description: 'Retrieves a collections payment promise by ID.\n',
  })
  .input(z.object({ 'collections-payment-promise-id': z.string() }))
  .output(
    z
      .object({
        collections_payment_promise: CollectionsPaymentPromiseSchema.meta({
          description: 'The updated `collections_payment_promise` resource.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsPaymentPromisesCollectionsPaymentPromiseId = os
  .route({
    method: 'POST',
    path: '/collections_payment_promises/{collections-payment-promise-id}',
    tags: ['collections_payment_promises'],
    summary: 'Update a collections payment promise',
    description:
      'Updates an active collections payment promise. You can change `promised_on`, `reason`, or `promised_by`; omitted parameters remain unchanged.\n',
  })
  .input(z.object({ 'collections-payment-promise-id': z.string() }))
  .output(
    z
      .object({
        collections_payment_promise: CollectionsPaymentPromiseSchema.meta({
          description: 'The updated `collections_payment_promise` resource.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

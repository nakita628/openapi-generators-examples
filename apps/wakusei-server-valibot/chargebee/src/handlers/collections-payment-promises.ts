import { os } from '@orpc/server'
import * as v from 'valibot'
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
            }),
          ),
          v.metadata({ examples: ['Azq8CVnhdtD7C1xD'], deprecated: false }),
        ),
      ),
      invoice_id: v.optional(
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
            }),
          ),
          v.metadata({ examples: ['inv_123'], deprecated: false }),
        ),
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
                v.picklist(['active', 'fulfilled', 'broken', 'cancelled']),
                v.description(
                  '* `active` - active\n* `fulfilled` - fulfilled\n* `broken` - broken\n* `cancelled` - cancelled',
                ),
                v.metadata({ examples: [null] }),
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
                collections_payment_promise: v.pipe(
                  CollectionsPaymentPromiseSchema,
                  v.description('Resource object representing collections_payment_promise'),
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
    v.pipe(
      v.object({
        collections_payment_promises: v.pipe(
          v.array(
            v.pipe(
              CollectionsPaymentPromiseSchema,
              v.description('Resource object representing collections_payment_promise'),
            ),
          ),
          v.description('One `collections_payment_promise` resource for each covered invoice.\n'),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'collections-payment-promise-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        collections_payment_promise: v.pipe(
          CollectionsPaymentPromiseSchema,
          v.description('The updated `collections_payment_promise` resource.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'collections-payment-promise-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        collections_payment_promise: v.pipe(
          CollectionsPaymentPromiseSchema,
          v.description('The updated `collections_payment_promise` resource.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'collections-payment-promise-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        collections_payment_promise: v.pipe(
          CollectionsPaymentPromiseSchema,
          v.description('The updated `collections_payment_promise` resource.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

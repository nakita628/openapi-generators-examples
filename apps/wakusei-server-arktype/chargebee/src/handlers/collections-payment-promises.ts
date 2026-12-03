import { os } from '@orpc/server'
import { type } from 'arktype'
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
        }),
      ),
      'invoice_id?': type('unknown').pipe(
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
          'is?': type("'active' | 'fulfilled' | 'broken' | 'cancelled'").describe(
            '* `active` - active\n* `fulfilled` - fulfilled\n* `broken` - broken\n* `cancelled` - cancelled',
          ),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          collections_payment_promise: CollectionsPaymentPromiseSchema.describe(
            'Resource object representing collections_payment_promise',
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
    type({
      collections_payment_promises: type(
        CollectionsPaymentPromiseSchema.describe(
          'Resource object representing collections_payment_promise',
        ),
      )
        .array()
        .describe('One `collections_payment_promise` resource for each covered invoice.\n'),
    }),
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
  .input(type({ 'collections-payment-promise-id': type('string') }))
  .output(
    type({
      collections_payment_promise: CollectionsPaymentPromiseSchema.describe(
        'The updated `collections_payment_promise` resource.\n',
      ),
    }),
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
  .input(type({ 'collections-payment-promise-id': type('string') }))
  .output(
    type({
      collections_payment_promise: CollectionsPaymentPromiseSchema.describe(
        'The updated `collections_payment_promise` resource.\n',
      ),
    }),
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
  .input(type({ 'collections-payment-promise-id': type('string') }))
  .output(
    type({
      collections_payment_promise: CollectionsPaymentPromiseSchema.describe(
        'The updated `collections_payment_promise` resource.\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

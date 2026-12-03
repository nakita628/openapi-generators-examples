import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SubscriptionCancellationSchema,
  UpcomingInvoiceItemCollectionSchema,
} from '../components'

export const getSubscriptionCancellations = os
  .route({
    method: 'GET',
    path: '/subscription-cancellations',
    tags: ['Orders'],
    summary: 'Retrieve a list of cancellations',
    description: 'Retrieve a list of cancellations for all subscriptions.',
    successDescription: 'A list of cancellations was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(SubscriptionCancellationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionCancellations = os
  .route({
    method: 'POST',
    path: '/subscription-cancellations',
    tags: ['Orders'],
    summary: 'Cancel an order',
    description: 'Cancel an order or preview the cancellation parameters before that.',
    successStatus: 201,
    successDescription: 'Cancellation was created, the order is or will be deactivated.',
  })
  .input(SubscriptionCancellationSchema)
  .output(SubscriptionCancellationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionCancellationsId = os
  .route({
    method: 'GET',
    path: '/subscription-cancellations/{id}',
    tags: ['Orders'],
    summary: 'Retrieve an order сancellation',
    description: 'Retrieve an order сancellation with specified identifier string.',
    successDescription: 'Cancellation was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(SubscriptionCancellationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionCancellationsId = os
  .route({
    method: 'PUT',
    path: '/subscription-cancellations/{id}',
    tags: ['Orders'],
    summary: 'Cancel an order',
    description: 'Cancel a subscription.',
    successDescription: 'Cancellation was updated, the order is or will be deactivated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_links?': type(type(SelfLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'appliedInvoiceId?': ResourceIdSchema.describe(
        'The identifier of the invoice where the cancellation fees or credits are applied.',
      ),
      'canceledBy?': type("'merchant' | 'customer'").describe('Who did the cancellation.'),
      'canceledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
      ),
      churnTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time when the subscription will be deactivated.'),
      'createdTime?': ServerTimestampSchema.describe(
        'The time of resource creation (when it is posted).',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Cancel reason description in free form.'),
      'lineItemSubtotal?': type('number').describe(
        "Subtotal of the line items which will be added after the subscription's cancellation.",
      ),
      'lineItems?': UpcomingInvoiceItemCollectionSchema.describe(
        'Items to be added to the new invoice. Proration item is generated and added automatically.',
      ),
      'prorated?': type('boolean').describe(
        "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
      ),
      'proratedInvoiceId?': ResourceIdSchema.describe(
        'Identifier of the invoice on which the cancellation proration is calculated.',
      ),
      'reason?': type(
        "'did-not-use' | 'did-not-want' | 'missing-features' | 'bugs-or-problems' | 'do-not-remember' | 'risk-warning' | 'contract-expired' | 'too-expensive' | 'other' | 'billing-failure'",
      ).describe('Cancellation reason.'),
      'status?': type("'draft' | 'confirmed' | 'completed' | 'revoked'").describe(
        '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
      ),
      subscriptionId: ResourceIdSchema.describe('Identifier of the canceled subscription order.'),
    }),
  )
  .output(SubscriptionCancellationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionCancellationsId = os
  .route({
    method: 'DELETE',
    path: '/subscription-cancellations/{id}',
    tags: ['Orders'],
    summary: 'Delete a cancellation',
    description: "Delete an order's cancellation. Only draft can be deleted.",
    successStatus: 204,
    successDescription: 'Cancellaton was deleted.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

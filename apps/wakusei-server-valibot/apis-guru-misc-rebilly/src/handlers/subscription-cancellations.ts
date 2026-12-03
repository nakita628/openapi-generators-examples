import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(SubscriptionCancellationSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      appliedInvoiceId: v.optional(
        v.pipe(
          ResourceIdSchema,
          v.description(
            'The identifier of the invoice where the cancellation fees or credits are applied.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      canceledBy: v.optional(
        v.pipe(
          v.optional(v.picklist(['merchant', 'customer']), 'customer'),
          v.description('Who did the cancellation.'),
        ),
      ),
      canceledTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      churnTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the subscription will be deactivated.'),
      ),
      createdTime: v.optional(
        v.pipe(
          ServerTimestampSchema,
          v.description('The time of resource creation (when it is posted).'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Cancel reason description in free form.'),
        ),
      ),
      lineItemSubtotal: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "Subtotal of the line items which will be added after the subscription's cancellation.",
          ),
          v.metadata({ examples: [49.95], readOnly: true }),
        ),
      ),
      lineItems: v.optional(
        v.pipe(
          UpcomingInvoiceItemCollectionSchema,
          v.description(
            'Items to be added to the new invoice. Proration item is generated and added automatically.',
          ),
        ),
      ),
      prorated: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
          ),
        ),
      ),
      proratedInvoiceId: v.optional(
        v.pipe(
          ResourceIdSchema,
          v.description(
            'Identifier of the invoice on which the cancellation proration is calculated.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.optional(
            v.picklist([
              'did-not-use',
              'did-not-want',
              'missing-features',
              'bugs-or-problems',
              'do-not-remember',
              'risk-warning',
              'contract-expired',
              'too-expensive',
              'other',
              'billing-failure',
            ]),
            'other',
          ),
          v.description('Cancellation reason.'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.optional(v.picklist(['draft', 'confirmed', 'completed', 'revoked']), 'confirmed'),
          v.description(
            '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
          ),
        ),
      ),
      subscriptionId: v.pipe(
        ResourceIdSchema,
        v.description('Identifier of the canceled subscription order.'),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

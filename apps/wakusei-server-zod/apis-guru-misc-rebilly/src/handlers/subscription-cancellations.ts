import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SubscriptionCancellationSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(SelfLinkSchema)
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      appliedInvoiceId: ResourceIdSchema.meta({
        description:
          'The identifier of the invoice where the cancellation fees or credits are applied.',
        readOnly: true,
      }).exactOptional(),
      canceledBy: z
        .enum(['merchant', 'customer'])
        .default('customer')
        .meta({ description: 'Who did the cancellation.' })
        .exactOptional(),
      canceledTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
          readOnly: true,
        })
        .exactOptional(),
      churnTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time when the subscription will be deactivated.' }),
      createdTime: ServerTimestampSchema.meta({
        description: 'The time of resource creation (when it is posted).',
      }).exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Cancel reason description in free form.' })
        .exactOptional(),
      lineItemSubtotal: z
        .number()
        .meta({
          description:
            "Subtotal of the line items which will be added after the subscription's cancellation.",
          examples: [49.95],
          readOnly: true,
        })
        .exactOptional(),
      lineItems: UpcomingInvoiceItemCollectionSchema.meta({
        description:
          'Items to be added to the new invoice. Proration item is generated and added automatically.',
      }).exactOptional(),
      prorated: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
        })
        .exactOptional(),
      proratedInvoiceId: ResourceIdSchema.meta({
        description: 'Identifier of the invoice on which the cancellation proration is calculated.',
        readOnly: true,
      }).exactOptional(),
      reason: z
        .enum([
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
        ])
        .default('other')
        .meta({ description: 'Cancellation reason.' })
        .exactOptional(),
      status: z
        .enum(['draft', 'confirmed', 'completed', 'revoked'])
        .default('confirmed')
        .meta({
          description:
            '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
        })
        .exactOptional(),
      subscriptionId: ResourceIdSchema.meta({
        description: 'Identifier of the canceled subscription order.',
      }),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SubscriptionCancellationSchema,
  UpcomingInvoiceItemCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionCancellationsRouter = t.router({
  getSubscriptionCancellations: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(SubscriptionCancellationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionCancellations: t.procedure
    .input(SubscriptionCancellationSchema)
    .output(SubscriptionCancellationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionCancellationsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(SubscriptionCancellationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionCancellationsId: t.procedure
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
          description:
            'Identifier of the invoice on which the cancellation proration is calculated.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionCancellationsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

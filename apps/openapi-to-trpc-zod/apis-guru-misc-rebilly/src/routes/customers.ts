import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContactObjectSchema,
  CustomerAverageValueSchema,
  CustomerLifetimeRevenueSchema,
  CustomerSchema,
  CustomerTimelineSchema,
  DefaultPaymentInstrumentLinkSchema,
  InvoiceSchema,
  LeadSourceEmbedSchema,
  LeadSourceLinkSchema,
  LeadSourceSchema,
  PaymentInstrumentSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TagSchema,
  TimelineExtraDataSchema,
  WebsiteLinkSchema,
} from '../components'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(CustomerSchema)
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        expand: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        _embedded: z
          .array(z.union([LeadSourceEmbedSchema]))
          .min(1)
          .meta({
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          })
          .exactOptional(),
        _links: z
          .array(
            z.union([
              SelfLinkSchema,
              DefaultPaymentInstrumentLinkSchema,
              LeadSourceLinkSchema,
              WebsiteLinkSchema,
            ]),
          )
          .min(3)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        averageValue: CustomerAverageValueSchema.exactOptional(),
        createdTime: ServerTimestampSchema.meta({
          description: 'The customer created time.',
        }).exactOptional(),
        customFields: ResourceCustomFieldsSchema.exactOptional(),
        defaultPaymentInstrument: PaymentInstrumentSchema.exactOptional(),
        email: z
          .email()
          .meta({ description: "The customer's email.", readOnly: true })
          .exactOptional(),
        firstName: z
          .string()
          .meta({ description: "The customer's first name.", readOnly: true })
          .exactOptional(),
        invoiceCount: z
          .int()
          .meta({
            description:
              'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
            readOnly: true,
          })
          .exactOptional(),
        lastName: z
          .string()
          .meta({ description: "The customer's last name.", readOnly: true })
          .exactOptional(),
        lastPaymentTime: ServerTimestampSchema.meta({
          description: 'The most recent time of an approved payment for the customer.',
        }).exactOptional(),
        lifetimeRevenue: CustomerLifetimeRevenueSchema.exactOptional(),
        paymentCount: z
          .int()
          .meta({
            description: 'The number of approved payments for the customer.',
            readOnly: true,
          })
          .exactOptional(),
        paymentToken: z
          .string()
          .meta({
            description:
              'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
            writeOnly: true,
          })
          .exactOptional(),
        primaryAddress: ContactObjectSchema.exactOptional(),
        revision: z
          .int()
          .meta({
            description:
              'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: "A list of customer's tags.", readOnly: true })
          .exactOptional(),
        updatedTime: ServerTimestampSchema.meta({
          description: 'The customer updated time.',
        }).exactOptional(),
        websiteId: ResourceIdSchema.meta({ description: "The website's ID." }).exactOptional(),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        targetCustomerId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdLeadSource: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(LeadSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersIdLeadSource: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        body: LeadSourceSchema,
      }),
    )
    .output(LeadSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersIdLeadSource: t.procedure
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
  getCustomersIdTimeline: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(CustomerTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersIdTimeline: t.procedure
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
        customData: z
          .object({})
          .meta({
            description:
              'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
            examples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
            writeOnly: true,
          })
          .exactOptional(),
        customEventType: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({
            description:
              'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
          })
          .exactOptional(),
        extraData: TimelineExtraDataSchema.exactOptional(),
        message: z
          .string()
          .meta({ description: 'The message that describes the message details.' })
          .exactOptional(),
        occurredTime: ServerTimestampSchema.meta({
          description: 'Timeline message time.',
        }).exactOptional(),
        triggeredBy: z
          .enum(['rebilly', 'app', 'direct-api'])
          .meta({
            description: 'Shows who or what triggered the Timeline message.',
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .enum([
            'customer-comment-created',
            'customer-created',
            'primary-address-changed',
            'default-payment-instrument-changed',
            'lead-source-changed',
            'custom-fields-changed',
            'coupon-applied',
            'coupon-redeemed',
            'coupon-redemption-canceled',
            'kyc-document-created',
            'kyc-document-accepted',
            'kyc-document-manually-accepted',
            'kyc-document-rejected',
            'kyc-document-manually-rejected',
            'kyc-document-modified',
            'payment-card-expired',
            'payment-instrument-created',
            'payment-instrument-deactivated',
            'customer-bank-account-blocked',
            'customer-blocked',
            'customer-payment-card-blocked',
            'invoice-created',
            'invoice-issued',
            'invoice-abandoned',
            'invoice-voided',
            'invoice-past-due',
            'invoice-paid',
            'invoice-partially-paid',
            'invoice-disputed',
            'invoice-refunded',
            'invoice-partially-refunded',
            'order-created',
            'order-renewed',
            'order-activated',
            'order-completed',
            'order-reactivated',
            'order-canceled',
            'order-upgraded',
            'order-downgraded',
            'order-churned',
            'order-paid-early',
            'transaction-approved',
            'transaction-canceled',
            'transaction-declined',
            'transaction-abandoned',
            'transaction-refunded',
            'transaction-voided',
            'transaction-discrepancy-found',
            'transaction-amount-discrepancy-found',
            'email-message-sent',
            'custom-event-processed',
            'custom-event',
            'transaction-waiting-gateway',
            'aml-list-was-possibly-matched',
            'experian-check-performed',
          ])
          .meta({ description: 'Timeline message type.' })
          .exactOptional(),
      }),
    )
    .output(CustomerTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdTimelineMessageId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        messageId: z.string(),
      }),
    )
    .output(CustomerTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersIdTimelineMessageId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        messageId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdUpcomingInvoices: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
          q: v.string(),
          expand: v.string(),
          fields: v.string(),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(v.array(CustomerSchema))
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
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
        fields: v.optional(v.string()),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _embedded: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([LeadSourceEmbedSchema])), v.minLength(1)),
            v.description(
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        _links: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.union([
                  SelfLinkSchema,
                  DefaultPaymentInstrumentLinkSchema,
                  LeadSourceLinkSchema,
                  WebsiteLinkSchema,
                ]),
              ),
              v.minLength(3),
            ),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        averageValue: v.optional(CustomerAverageValueSchema),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The customer created time.')),
        ),
        customFields: v.optional(ResourceCustomFieldsSchema),
        defaultPaymentInstrument: v.optional(PaymentInstrumentSchema),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description("The customer's email."),
            v.metadata({ readOnly: true }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.string(),
            v.description("The customer's first name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        invoiceCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.string(),
            v.description("The customer's last name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastPaymentTime: v.optional(
          v.pipe(
            ServerTimestampSchema,
            v.description('The most recent time of an approved payment for the customer.'),
          ),
        ),
        lifetimeRevenue: v.optional(CustomerLifetimeRevenueSchema),
        paymentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of approved payments for the customer.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        paymentToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        primaryAddress: v.optional(ContactObjectSchema),
        revision: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description("A list of customer's tags."),
            v.metadata({ readOnly: true }),
          ),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The customer updated time.')),
        ),
        websiteId: v.optional(v.pipe(ResourceIdSchema, v.description("The website's ID."))),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        targetCustomerId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdLeadSource: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(LeadSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersIdLeadSource: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        body: LeadSourceSchema,
      }),
    )
    .output(LeadSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersIdLeadSource: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdTimeline: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        filter: v.optional(v.string()),
        sort: v.optional(v.array(v.string())),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(CustomerTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersIdTimeline: t.procedure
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
        customData: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
            ),
            v.metadata({
              examples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
              writeOnly: true,
            }),
          ),
        ),
        customEventType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            v.description(
              'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
            ),
          ),
        ),
        extraData: v.optional(TimelineExtraDataSchema),
        message: v.optional(
          v.pipe(v.string(), v.description('The message that describes the message details.')),
        ),
        occurredTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Timeline message time.')),
        ),
        triggeredBy: v.optional(
          v.pipe(
            v.picklist(['rebilly', 'app', 'direct-api']),
            v.description('Shows who or what triggered the Timeline message.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Timeline message type.'),
          ),
        ),
      }),
    )
    .output(CustomerTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdTimelineMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .output(CustomerTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersIdTimelineMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdUpcomingInvoices: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

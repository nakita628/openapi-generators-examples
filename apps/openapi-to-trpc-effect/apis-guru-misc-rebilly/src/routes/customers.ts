import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(Schema.toStandardSchemaV1(CustomerSchema))
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          expand: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          _embedded: Schema.optionalKey(
            Schema.Array(Schema.Union([LeadSourceEmbedSchema]))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Any embedded objects available that are requested by the `expand` querystring parameter.',
                readOnly: true,
              }),
          ),
          _links: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                SelfLinkSchema,
                DefaultPaymentInstrumentLinkSchema,
                LeadSourceLinkSchema,
                WebsiteLinkSchema,
              ]),
            )
              .check(Schema.isMinLength(3))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          averageValue: Schema.optionalKey(CustomerAverageValueSchema),
          createdTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'The customer created time.' }),
          ),
          customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
          defaultPaymentInstrument: Schema.optionalKey(PaymentInstrumentSchema),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: "The customer's email.", readOnly: true }),
          ),
          firstName: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's first name.", readOnly: true }),
          ),
          invoiceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
              readOnly: true,
            }),
          ),
          lastName: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's last name.", readOnly: true }),
          ),
          lastPaymentTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({
              description: 'The most recent time of an approved payment for the customer.',
            }),
          ),
          lifetimeRevenue: Schema.optionalKey(CustomerLifetimeRevenueSchema),
          paymentCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of approved payments for the customer.',
              readOnly: true,
            }),
          ),
          paymentToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
              writeOnly: true,
            }),
          ),
          primaryAddress: Schema.optionalKey(ContactObjectSchema),
          revision: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
              readOnly: true,
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description: "A list of customer's tags.",
              readOnly: true,
            }),
          ),
          updatedTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'The customer updated time.' }),
          ),
          websiteId: Schema.optionalKey(
            ResourceIdSchema.annotate({ description: "The website's ID." }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          targetCustomerId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdLeadSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersIdLeadSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          body: LeadSourceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersIdLeadSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerTimelineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersIdTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Array(SelfLinkSchema)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          customData: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
              jsonSchemaExamples: [
                { customAttribute: 'customValue', otherAttribute: 'otherValue' },
              ],
              writeOnly: true,
            }),
          ),
          customEventType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
            }),
          ),
          extraData: Schema.optionalKey(TimelineExtraDataSchema),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The message that describes the message details.',
            }),
          ),
          occurredTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'Timeline message time.' }),
          ),
          triggeredBy: Schema.optionalKey(
            Schema.Literals(['rebilly', 'app', 'direct-api']).annotate({
              description: 'Shows who or what triggered the Timeline message.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Timeline message type.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerTimelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdTimelineMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          messageId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersIdTimelineMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          messageId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdUpcomingInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

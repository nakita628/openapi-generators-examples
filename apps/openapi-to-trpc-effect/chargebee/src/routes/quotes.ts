import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreditNoteSchema,
  CustomerSchema,
  DownloadSchema,
  InvoiceSchema,
  QuoteEntitlementSchema,
  QuoteLineGroupSchema,
  QuoteSchema,
  QuotedChargeSchema,
  QuotedRampSchema,
  QuotedSubscriptionSchema,
  SubscriptionSchema,
  UnbilledChargeSchema,
} from '../components'

const t = initTRPC.create()

export const quotesRouter = t.router({
  getQuotesQuoteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_subscription: Schema.optionalKey(
            QuotedSubscriptionSchema.annotate({
              description: 'Resource object representing quoted_subscription\n',
            }),
          ),
          quoted_charge: Schema.optionalKey(
            QuotedChargeSchema.annotate({
              description: 'Resource object representing quoted_charge\n',
            }),
          ),
          quoted_ramp: Schema.optionalKey(
            QuotedRampSchema.annotate({
              description: 'Resource object representing quoted_ramp\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdUpdateStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_subscription: Schema.optionalKey(
            QuotedSubscriptionSchema.annotate({
              description: 'Resource object representing quoted_subscription\n',
            }),
          ),
          quoted_charge: Schema.optionalKey(
            QuotedChargeSchema.annotate({
              description: 'Resource object representing quoted_charge\n',
            }),
          ),
          quoted_ramp: Schema.optionalKey(
            QuotedRampSchema.annotate({
              description: 'Resource object representing quoted_ramp\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdExtendExpiryDate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_subscription: Schema.optionalKey(
            QuotedSubscriptionSchema.annotate({
              description: 'Resource object representing quoted_subscription\n',
            }),
          ),
          quoted_charge: Schema.optionalKey(
            QuotedChargeSchema.annotate({
              description: 'Resource object representing quoted_charge\n',
            }),
          ),
          quoted_ramp: Schema.optionalKey(
            QuotedRampSchema.annotate({
              description: 'Resource object representing quoted_ramp\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditUpdateSubscriptionQuoteForItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_subscription: Schema.optionalKey(
            QuotedSubscriptionSchema.annotate({
              description: 'Resource object representing quoted_subscription\n',
            }),
          ),
          quoted_ramp: Schema.optionalKey(
            QuotedRampSchema.annotate({
              description: 'Resource object representing quoted_ramp\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          include_deleted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['123'], jsonSchemaDeprecated: false }),
          ),
          customer_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['4gmiXbsjdm'], jsonSchemaDeprecated: false }),
          ),
          subscription_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_present: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['4gmiXbsjdm'], jsonSchemaDeprecated: false }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'open',
                  'accepted',
                  'declined',
                  'invoiced',
                  'closed',
                  'pending_approval',
                  'approval_rejected',
                  'proposed',
                  'voided',
                  'expired',
                ]).annotate({
                  description:
                    '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'open',
                  'accepted',
                  'declined',
                  'invoiced',
                  'closed',
                  'pending_approval',
                  'approval_rejected',
                  'proposed',
                  'voided',
                  'expired',
                ]).annotate({
                  description:
                    '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'open',
                  'accepted',
                  'declined',
                  'invoiced',
                  'closed',
                  'pending_approval',
                  'approval_rejected',
                  'proposed',
                  'voided',
                  'expired',
                ]).annotate({
                  description:
                    '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'open',
                  'accepted',
                  'declined',
                  'invoiced',
                  'closed',
                  'pending_approval',
                  'approval_rejected',
                  'proposed',
                  'voided',
                  'expired',
                ]).annotate({
                  description:
                    '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['open'], jsonSchemaDeprecated: false }),
          ),
          date: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1243545465'], jsonSchemaDeprecated: false }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literal('date').annotate({ jsonSchemaExamples: [null] }),
              ),
              desc: Schema.optionalKey(
                Schema.Literal('date').annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              quote: QuoteSchema.annotate({ description: 'Resource object representing quote' }),
              quoted_subscription: Schema.optionalKey(
                QuotedSubscriptionSchema.annotate({
                  description: 'Resource object representing quoted_subscription',
                }),
              ),
              quoted_ramp: Schema.optionalKey(
                QuotedRampSchema.annotate({
                  description: 'Resource object representing quoted_ramp',
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdConvert: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_subscription: Schema.optionalKey(
            QuotedSubscriptionSchema.annotate({
              description: 'Resource object representing quoted_subscription\n',
            }),
          ),
          quoted_charge: Schema.optionalKey(
            QuotedChargeSchema.annotate({
              description: 'Resource object representing quoted_charge\n',
            }),
          ),
          quoted_ramp: Schema.optionalKey(
            QuotedRampSchema.annotate({
              description: 'Resource object representing quoted_ramp\n',
            }),
          ),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          subscription: Schema.optionalKey(
            SubscriptionSchema.annotate({
              description: 'Resource object representing subscription\n',
            }),
          ),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          credit_note: Schema.optionalKey(
            CreditNoteSchema.annotate({
              description: 'Resource object representing credit_note\n',
            }),
          ),
          unbilled_charges: Schema.optionalKey(
            Schema.Array(
              UnbilledChargeSchema.annotate({
                description: 'Resource object representing unbilled_charge',
              }),
            ).annotate({
              description: 'Resource object representing unbilled_charge\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_subscription: Schema.optionalKey(
            QuotedSubscriptionSchema.annotate({
              description: 'Resource object representing quoted_subscription\n',
            }),
          ),
          quoted_charge: Schema.optionalKey(
            QuotedChargeSchema.annotate({
              description: 'Resource object representing quoted_charge\n',
            }),
          ),
          quoted_ramp: Schema.optionalKey(
            QuotedRampSchema.annotate({
              description: 'Resource object representing quoted_ramp\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditCreateSubscriptionQuoteForItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_subscription: Schema.optionalKey(
            QuotedSubscriptionSchema.annotate({
              description: 'Resource object representing quoted_subscription\n',
            }),
          ),
          quoted_ramp: Schema.optionalKey(
            QuotedRampSchema.annotate({
              description: 'Resource object representing quoted_ramp\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesUpdateSubscriptionQuoteForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_subscription: Schema.optionalKey(
            QuotedSubscriptionSchema.annotate({
              description: 'Resource object representing quoted_subscription\n',
            }),
          ),
          quoted_ramp: Schema.optionalKey(
            QuotedRampSchema.annotate({
              description: 'Resource object representing quoted_ramp\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdQuoteLineGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'quote-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              quote_line_group: QuoteLineGroupSchema.annotate({
                description: 'Resource object representing quote_line_group',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditForChargeItemsAndCharges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_charge: Schema.optionalKey(
            QuotedChargeSchema.annotate({
              description: 'Resource object representing quoted_charge\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdPdf: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'quote-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: DownloadSchema.annotate({
            description: 'Resource object representing download\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesCreateForChargeItemsAndCharges: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: QuoteSchema.annotate({ description: 'Resource object representing quote\n' }),
          quoted_charge: Schema.optionalKey(
            QuotedChargeSchema.annotate({
              description: 'Resource object representing quoted_charge\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdQuoteEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'quote-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          entity_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          start_date: Schema.optionalKey(
            Schema.Struct({
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1780252200'], jsonSchemaDeprecated: false }),
          ),
          end_date: Schema.optionalKey(
            Schema.Struct({
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1782844200'], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              quote_entitlement: QuoteEntitlementSchema.annotate({
                description: 'Resource object representing quote_entitlement',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

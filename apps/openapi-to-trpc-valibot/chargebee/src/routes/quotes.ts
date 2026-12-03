import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_subscription: v.optional(
            v.pipe(
              QuotedSubscriptionSchema,
              v.description('Resource object representing quoted_subscription\n'),
            ),
          ),
          quoted_charge: v.optional(
            v.pipe(
              QuotedChargeSchema,
              v.description('Resource object representing quoted_charge\n'),
            ),
          ),
          quoted_ramp: v.optional(
            v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdUpdateStatus: t.procedure
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_subscription: v.optional(
            v.pipe(
              QuotedSubscriptionSchema,
              v.description('Resource object representing quoted_subscription\n'),
            ),
          ),
          quoted_charge: v.optional(
            v.pipe(
              QuotedChargeSchema,
              v.description('Resource object representing quoted_charge\n'),
            ),
          ),
          quoted_ramp: v.optional(
            v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdExtendExpiryDate: t.procedure
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_subscription: v.optional(
            v.pipe(
              QuotedSubscriptionSchema,
              v.description('Resource object representing quoted_subscription\n'),
            ),
          ),
          quoted_charge: v.optional(
            v.pipe(
              QuotedChargeSchema,
              v.description('Resource object representing quoted_charge\n'),
            ),
          ),
          quoted_ramp: v.optional(
            v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditUpdateSubscriptionQuoteForItems: t.procedure
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_subscription: v.optional(
            v.pipe(
              QuotedSubscriptionSchema,
              v.description('Resource object representing quoted_subscription\n'),
            ),
          ),
          quoted_ramp: v.optional(
            v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotes: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        include_deleted: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['123'], deprecated: false }),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['4gmiXbsjdm'], deprecated: false }),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['4gmiXbsjdm'], deprecated: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['open'], deprecated: false }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1243545465'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(v.literal('date'), v.metadata({ examples: [null] })),
                desc: v.pipe(v.literal('date'), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: [null] }),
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
                  quote: v.pipe(QuoteSchema, v.description('Resource object representing quote')),
                  quoted_subscription: v.optional(
                    v.pipe(
                      QuotedSubscriptionSchema,
                      v.description('Resource object representing quoted_subscription'),
                    ),
                  ),
                  quoted_ramp: v.optional(
                    v.pipe(
                      QuotedRampSchema,
                      v.description('Resource object representing quoted_ramp'),
                    ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdConvert: t.procedure
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_subscription: v.optional(
            v.pipe(
              QuotedSubscriptionSchema,
              v.description('Resource object representing quoted_subscription\n'),
            ),
          ),
          quoted_charge: v.optional(
            v.pipe(
              QuotedChargeSchema,
              v.description('Resource object representing quoted_charge\n'),
            ),
          ),
          quoted_ramp: v.optional(
            v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          subscription: v.optional(
            v.pipe(
              SubscriptionSchema,
              v.description('Resource object representing subscription\n'),
            ),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
          credit_note: v.optional(
            v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note\n')),
          ),
          unbilled_charges: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  UnbilledChargeSchema,
                  v.description('Resource object representing unbilled_charge'),
                ),
              ),
              v.description('Resource object representing unbilled_charge\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdDelete: t.procedure
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_subscription: v.optional(
            v.pipe(
              QuotedSubscriptionSchema,
              v.description('Resource object representing quoted_subscription\n'),
            ),
          ),
          quoted_charge: v.optional(
            v.pipe(
              QuotedChargeSchema,
              v.description('Resource object representing quoted_charge\n'),
            ),
          ),
          quoted_ramp: v.optional(
            v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditCreateSubscriptionQuoteForItems: t.procedure
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_subscription: v.optional(
            v.pipe(
              QuotedSubscriptionSchema,
              v.description('Resource object representing quoted_subscription\n'),
            ),
          ),
          quoted_ramp: v.optional(
            v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesUpdateSubscriptionQuoteForItems: t.procedure
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_subscription: v.optional(
            v.pipe(
              QuotedSubscriptionSchema,
              v.description('Resource object representing quoted_subscription\n'),
            ),
          ),
          quoted_ramp: v.optional(
            v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdQuoteLineGroups: t.procedure
    .input(
      v.object({
        'quote-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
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
                  quote_line_group: v.pipe(
                    QuoteLineGroupSchema,
                    v.description('Resource object representing quote_line_group'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditForChargeItemsAndCharges: t.procedure
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_charge: v.optional(
            v.pipe(
              QuotedChargeSchema,
              v.description('Resource object representing quoted_charge\n'),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdPdf: t.procedure
    .input(v.object({ 'quote-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          download: v.pipe(
            DownloadSchema,
            v.description('Resource object representing download\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesCreateForChargeItemsAndCharges: t.procedure
    .output(
      v.pipe(
        v.object({
          quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
          quoted_charge: v.optional(
            v.pipe(
              QuotedChargeSchema,
              v.description('Resource object representing quoted_charge\n'),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdQuoteEntitlements: t.procedure
    .input(
      v.object({
        'quote-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        entity_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.partial(
              v.object({
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1780252200'], deprecated: false }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.partial(
              v.object({
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1782844200'], deprecated: false }),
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
                  quote_entitlement: v.pipe(
                    QuoteEntitlementSchema,
                    v.description('Resource object representing quote_entitlement'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

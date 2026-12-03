import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CountrySchema,
  CurrencySchema,
  GrossRevenuesSchema,
  InvoiceCollectionsSchema,
  InvoicedUsagesSchema,
  MrrsSchema,
  OverdueBalancesSchema,
  UsagesSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsGrossRevenue: t.procedure
    .input(
      v.partial(
        v.object({
          currency: v.intersect([
            CurrencySchema,
            v.pipe(v.any(), v.metadata({ examples: ['USD'] })),
          ]),
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
          months: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        }),
      ),
    )
    .output(GrossRevenuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsInvoiceCollection: t.procedure
    .input(
      v.partial(
        v.object({
          currency: v.intersect([
            CurrencySchema,
            v.pipe(v.any(), v.metadata({ examples: ['USD'] })),
          ]),
          billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
          months: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        }),
      ),
    )
    .output(InvoiceCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsInvoicedUsage: t.procedure
    .input(
      v.partial(
        v.object({
          currency: v.intersect([
            CurrencySchema,
            v.pipe(v.any(), v.metadata({ examples: ['USD'] })),
          ]),
          billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
          months: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        }),
      ),
    )
    .output(InvoicedUsagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsMrr: t.procedure
    .input(
      v.partial(
        v.object({
          currency: v.intersect([
            CurrencySchema,
            v.pipe(v.any(), v.metadata({ examples: ['USD'] })),
          ]),
          billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
          months: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        }),
      ),
    )
    .output(MrrsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsOverdueBalance: t.procedure
    .input(
      v.partial(
        v.object({
          currency: v.intersect([
            CurrencySchema,
            v.pipe(v.any(), v.metadata({ examples: ['USD'] })),
          ]),
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
          months: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        }),
      ),
    )
    .output(OverdueBalancesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsUsage: t.procedure
    .input(
      v.object({
        time_granularity: v.pipe(
          v.optional(v.picklist(['daily', 'weekly', 'monthly']), 'daily'),
          v.metadata({ examples: ['monthly'] }),
        ),
        currency: v.optional(
          v.intersect([CurrencySchema, v.pipe(v.any(), v.metadata({ examples: ['USD'] }))]),
        ),
        from_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-11-01'] }),
          ),
        ),
        to_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-11-30'] }),
          ),
        ),
        customer_type: v.optional(
          v.pipe(v.picklist(['individual', 'company']), v.metadata({ examples: ['individual'] })),
        ),
        external_customer_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['ext-customer-123'] })),
        ),
        customer_country: v.optional(
          v.intersect([CountrySchema, v.pipe(v.any(), v.metadata({ examples: ['US'] }))]),
        ),
        external_subscription_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['ext-subscription-123'] })),
        ),
        is_billable_metric_recurring: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        ),
        plan_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['plan-code-123'] }))),
        billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['code1'] }))),
      }),
    )
    .output(UsagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

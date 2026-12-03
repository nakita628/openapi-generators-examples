import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(GrossRevenuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsInvoiceCollection: t.procedure
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(InvoiceCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsInvoicedUsage: t.procedure
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(InvoicedUsagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsMrr: t.procedure
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(MrrsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsOverdueBalance: t.procedure
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(OverdueBalancesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsUsage: t.procedure
    .input(
      z.object({
        time_granularity: z
          .enum(['daily', 'weekly', 'monthly'])
          .default('daily')
          .meta({ examples: ['monthly'] })
          .exactOptional(),
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2023-11-01'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2023-11-30'] })
          .exactOptional(),
        customer_type: z
          .enum(['individual', 'company'])
          .meta({ examples: ['individual'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['ext-customer-123'] })
          .exactOptional(),
        customer_country: z
          .intersection(CountrySchema, z.any().meta({ examples: ['US'] }))
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['ext-subscription-123'] })
          .exactOptional(),
        is_billable_metric_recurring: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        plan_code: z
          .string()
          .meta({ examples: ['plan-code-123'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['code1'] })
          .exactOptional(),
      }),
    )
    .output(UsagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

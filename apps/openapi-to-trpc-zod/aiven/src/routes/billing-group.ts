import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BillingGroupCreateRequestBodySchema,
  BillingGroupCreateResponseSchema,
  BillingGroupCreditsClaimResponseSchema,
  BillingGroupCreditsListResponseSchema,
  BillingGroupDeleteResponseSchema,
  BillingGroupEventListResponseSchema,
  BillingGroupGetResponseSchema,
  BillingGroupInvoiceGetResponseSchema,
  BillingGroupInvoiceLinesListResponseSchema,
  BillingGroupInvoiceListResponseSchema,
  BillingGroupListResponseSchema,
  BillingGroupProjectAssignResponseSchema,
  BillingGroupProjectListResponseSchema,
  BillingGroupProjectsAssignResponseSchema,
  BillingGroupUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupRouter = t.router({
  getBillingGroup: t.procedure.output(BillingGroupListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBillingGroup: t.procedure
    .input(BillingGroupCreateRequestBodySchema)
    .output(BillingGroupCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdCredits: t.procedure
    .input(z.object({ billing_group_id: z.string() }))
    .output(BillingGroupCreditsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdCredits: t.procedure
    .input(
      z.object({ billing_group_id: z.string(), code: z.string().meta({ description: 'Code' }) }),
    )
    .output(BillingGroupCreditsClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupId: t.procedure
    .input(z.object({ billing_group_id: z.string() }))
    .output(BillingGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingGroupBillingGroupId: t.procedure
    .input(
      z.object({
        billing_group_id: z.string(),
        account_id: z.string().max(36).meta({ description: 'Account ID' }).exactOptional(),
        address_lines: z
          .array(z.string())
          .max(3)
          .meta({ description: 'Address lines' })
          .exactOptional(),
        billing_address_id: z.string().max(36).meta({ description: 'Address ID' }).exactOptional(),
        billing_contact_emails: z
          .array(
            z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }),
          )
          .max(10)
          .meta({ description: 'List of billing groups contact email addresses' })
          .exactOptional(),
        billing_currency: z
          .enum([
            'AUD',
            'CAD',
            'CHF',
            'DKK',
            'EUR',
            'GBP',
            'JPY',
            'NOK',
            'NZD',
            'SEK',
            'SGD',
            'USD',
          ])
          .meta({ description: 'Billing currency' })
          .exactOptional(),
        billing_emails: z
          .array(
            z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }),
          )
          .max(10)
          .meta({ description: 'List of project billing email addresses' })
          .exactOptional(),
        billing_extra_text: z
          .string()
          .max(1000)
          .meta({
            description:
              'Extra text to be included in all project invoices, e.g. purchase order or cost center number',
          })
          .exactOptional(),
        billing_group_name: z
          .string()
          .max(128)
          .meta({ description: 'Billing group name' })
          .exactOptional(),
        card_id: z.string().max(64).meta({ description: 'Credit card ID' }).exactOptional(),
        city: z.string().max(50).meta({ description: 'Address city' }).exactOptional(),
        company: z.string().max(83).meta({ description: 'Name of a company' }).exactOptional(),
        country_code: z
          .string()
          .max(2)
          .meta({ description: 'Two letter country code for billing country' })
          .exactOptional(),
        shipping_address_id: z.string().max(36).meta({ description: 'Address ID' }).exactOptional(),
        state: z
          .string()
          .max(30)
          .meta({ description: 'Address state or province' })
          .exactOptional(),
        vat_id: z
          .string()
          .max(64)
          .meta({ description: 'EU VAT Identification Number' })
          .exactOptional(),
        zip_code: z.string().max(36).meta({ description: 'Address zip code' }).exactOptional(),
      }),
    )
    .output(BillingGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupBillingGroupId: t.procedure
    .input(z.object({ billing_group_id: z.string() }))
    .output(BillingGroupDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdEvents: t.procedure
    .input(z.object({ billing_group_id: z.string() }))
    .output(BillingGroupEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsv: t.procedure
    .input(
      z.object({
        billing_group_id: z.string(),
        invoice_number: z.string(),
        cookie: z.string(),
        project: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookie: t.procedure
    .input(
      z.object({
        billing_group_id: z.string(),
        invoice_number: z.string(),
        download_cookie: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumber: t.procedure
    .input(z.object({ billing_group_id: z.string(), invoice_number: z.string() }))
    .output(BillingGroupInvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberLines: t.procedure
    .input(z.object({ billing_group_id: z.string(), invoice_number: z.string() }))
    .output(BillingGroupInvoiceLinesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoice: t.procedure
    .input(z.object({ billing_group_id: z.string() }))
    .output(BillingGroupInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdProjectAssignProject: t.procedure
    .input(z.object({ billing_group_id: z.string(), project: z.string() }))
    .output(BillingGroupProjectAssignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdProjects: t.procedure
    .input(z.object({ billing_group_id: z.string() }))
    .output(BillingGroupProjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdProjectsAssign: t.procedure
    .input(z.object({ billing_group_id: z.string() }))
    .output(BillingGroupProjectsAssignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

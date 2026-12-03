import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupCreditsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdCredits: t.procedure
    .input(
      v.object({ billing_group_id: v.string(), code: v.pipe(v.string(), v.description('Code')) }),
    )
    .output(BillingGroupCreditsClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupId: t.procedure
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingGroupBillingGroupId: t.procedure
    .input(
      v.object({
        billing_group_id: v.string(),
        account_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Account ID')),
        ),
        address_lines: v.optional(
          v.pipe(v.pipe(v.array(v.string()), v.maxLength(3)), v.description('Address lines')),
        ),
        billing_address_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Address ID')),
        ),
        billing_contact_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('List of billing groups contact email addresses'),
          ),
        ),
        billing_currency: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Billing currency'),
          ),
        ),
        billing_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('List of project billing email addresses'),
          ),
        ),
        billing_extra_text: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'Extra text to be included in all project invoices, e.g. purchase order or cost center number',
            ),
          ),
        ),
        billing_group_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Billing group name')),
        ),
        card_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Credit card ID')),
        ),
        city: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Address city')),
        ),
        company: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(83)), v.description('Name of a company')),
        ),
        country_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2)),
            v.description('Two letter country code for billing country'),
          ),
        ),
        shipping_address_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Address ID')),
        ),
        state: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(30)),
            v.description('Address state or province'),
          ),
        ),
        vat_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('EU VAT Identification Number'),
          ),
        ),
        zip_code: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Address zip code')),
        ),
      }),
    )
    .output(BillingGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupBillingGroupId: t.procedure
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdEvents: t.procedure
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsv: t.procedure
    .input(
      v.object({
        billing_group_id: v.string(),
        invoice_number: v.string(),
        cookie: v.string(),
        project: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookie: t.procedure
    .input(
      v.object({
        billing_group_id: v.string(),
        invoice_number: v.string(),
        download_cookie: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumber: t.procedure
    .input(v.object({ billing_group_id: v.string(), invoice_number: v.string() }))
    .output(BillingGroupInvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberLines: t.procedure
    .input(v.object({ billing_group_id: v.string(), invoice_number: v.string() }))
    .output(BillingGroupInvoiceLinesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoice: t.procedure
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdProjectAssignProject: t.procedure
    .input(v.object({ billing_group_id: v.string(), project: v.string() }))
    .output(BillingGroupProjectAssignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdProjects: t.procedure
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupProjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdProjectsAssign: t.procedure
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupProjectsAssignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

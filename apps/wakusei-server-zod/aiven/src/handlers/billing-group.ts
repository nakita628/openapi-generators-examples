import { os } from '@orpc/server'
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

export const getBillingGroup = os
  .route({
    method: 'GET',
    path: '/billing-group',
    tags: ['BillingGroup'],
    summary: 'List billing groups',
    description:
      '<p>The API endpoint /v1/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .output(BillingGroupListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingGroup = os
  .route({
    method: 'POST',
    path: '/billing-group',
    tags: ['BillingGroup'],
    summary: 'Create a billing group',
    description:
      '<p>The API endpoint /v1/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(BillingGroupCreateRequestBodySchema)
  .output(BillingGroupCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupIdCredits = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}/credits',
    tags: ['BillingGroup'],
    summary: 'List billing group credits',
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string() }))
  .output(BillingGroupCreditsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingGroupBillingGroupIdCredits = os
  .route({
    method: 'POST',
    path: '/billing-group/{billing_group_id}/credits',
    tags: ['BillingGroup'],
    summary: 'Claim a credit code',
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string(), code: z.string().meta({ description: 'Code' }) }))
  .output(BillingGroupCreditsClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupId = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}',
    tags: ['BillingGroup'],
    summary: 'Get billing group details',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string() }))
  .output(BillingGroupGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillingGroupBillingGroupId = os
  .route({
    method: 'PUT',
    path: '/billing-group/{billing_group_id}',
    tags: ['BillingGroup'],
    summary: 'Update billing group',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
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
        .array(z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }))
        .max(10)
        .meta({ description: 'List of billing groups contact email addresses' })
        .exactOptional(),
      billing_currency: z
        .enum(['AUD', 'CAD', 'CHF', 'DKK', 'EUR', 'GBP', 'JPY', 'NOK', 'NZD', 'SEK', 'SGD', 'USD'])
        .meta({ description: 'Billing currency' })
        .exactOptional(),
      billing_emails: z
        .array(z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }))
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
      state: z.string().max(30).meta({ description: 'Address state or province' }).exactOptional(),
      vat_id: z
        .string()
        .max(64)
        .meta({ description: 'EU VAT Identification Number' })
        .exactOptional(),
      zip_code: z.string().max(36).meta({ description: 'Address zip code' }).exactOptional(),
    }),
  )
  .output(BillingGroupUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBillingGroupBillingGroupId = os
  .route({
    method: 'DELETE',
    path: '/billing-group/{billing_group_id}',
    tags: ['BillingGroup'],
    summary: 'Delete billing group',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string() }))
  .output(BillingGroupDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupIdEvents = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}/events',
    tags: ['BillingGroup'],
    summary: 'List billing group events',
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string() }))
  .output(BillingGroupEventListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsv = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}/invoice/{invoice_number}/csv',
    tags: ['BillingGroup'],
    summary: 'Get a single invoice as a CSV of invoice lines',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/csv is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/csv instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Returns a CSV report',
  })
  .input(
    z.object({
      billing_group_id: z.string(),
      invoice_number: z.string(),
      cookie: z.string(),
      project: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookie = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}/invoice/{invoice_number}/{download_cookie}',
    tags: ['BillingGroup'],
    summary: 'Download PDF invoice',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/{download_cookie} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/pdf instead. It will be removed on 2026-07-17.</p>',
    deprecated: true,
    successDescription: 'Returns a PDF report',
  })
  .input(
    z.object({
      billing_group_id: z.string(),
      invoice_number: z.string(),
      download_cookie: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupIdInvoiceInvoiceNumber = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}/invoice/{invoice_number}',
    tags: ['BillingGroup'],
    summary: 'Get a single invoice',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number} instead. It will be removed on 2026-07-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string(), invoice_number: z.string() }))
  .output(BillingGroupInvoiceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupIdInvoiceInvoiceNumberLines = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}/invoice/{invoice_number}/lines',
    tags: ['BillingGroup'],
    summary: 'Get invoice lines for a single invoice',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/lines is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/lines instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string(), invoice_number: z.string() }))
  .output(BillingGroupInvoiceLinesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupIdInvoice = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}/invoice',
    tags: ['BillingGroup'],
    summary: 'Get invoices generated for billing group',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoices instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string() }))
  .output(BillingGroupInvoiceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingGroupBillingGroupIdProjectAssignProject = os
  .route({
    method: 'POST',
    path: '/billing-group/{billing_group_id}/project-assign/{project}',
    tags: ['BillingGroup'],
    summary: 'Assign project to billing group',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id}/project-assign/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2026-07-17.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string(), project: z.string() }))
  .output(BillingGroupProjectAssignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupBillingGroupIdProjects = os
  .route({
    method: 'GET',
    path: '/billing-group/{billing_group_id}/projects',
    tags: ['BillingGroup'],
    summary: 'Get projects assigned to billing group',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string() }))
  .output(BillingGroupProjectListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingGroupBillingGroupIdProjectsAssign = os
  .route({
    method: 'POST',
    path: '/billing-group/{billing_group_id}/projects-assign',
    tags: ['BillingGroup'],
    summary: 'Assign projects to billing group',
    description:
      '<p>The API endpoint /v1/billing-group/{billing_group_id}/projects-assign is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2026-07-17.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(z.object({ billing_group_id: z.string() }))
  .output(BillingGroupProjectsAssignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

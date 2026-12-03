import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ billing_group_id: type('string') }))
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
  .input(type({ billing_group_id: type('string'), code: type('string').describe('Code') }))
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
  .input(type({ billing_group_id: type('string') }))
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
    type({
      billing_group_id: type('string'),
      'account_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Account ID'),
      'address_lines?': type('string[]').and(type('unknown[] <= 3')).describe('Address lines'),
      'billing_address_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Address ID'),
      'billing_contact_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('User email address'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('List of billing groups contact email addresses'),
      'billing_currency?': type(
        "'AUD' | 'CAD' | 'CHF' | 'DKK' | 'EUR' | 'GBP' | 'JPY' | 'NOK' | 'NZD' | 'SEK' | 'SGD' | 'USD'",
      ).describe('Billing currency'),
      'billing_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('User email address'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('List of project billing email addresses'),
      'billing_extra_text?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'Extra text to be included in all project invoices, e.g. purchase order or cost center number',
        ),
      'billing_group_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Billing group name'),
      'card_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Credit card ID'),
      'city?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Address city'),
      'company?': type('string')
        .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
        .describe('Name of a company'),
      'country_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
        .describe('Two letter country code for billing country'),
      'shipping_address_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Address ID'),
      'state?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Address state or province'),
      'vat_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('EU VAT Identification Number'),
      'zip_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Address zip code'),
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
  .input(type({ billing_group_id: type('string') }))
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
  .input(type({ billing_group_id: type('string') }))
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
    type({
      billing_group_id: type('string'),
      invoice_number: type('string'),
      cookie: type('string'),
      'project?': type('string'),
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
    type({
      billing_group_id: type('string'),
      invoice_number: type('string'),
      download_cookie: type('string'),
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
  .input(type({ billing_group_id: type('string'), invoice_number: type('string') }))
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
  .input(type({ billing_group_id: type('string'), invoice_number: type('string') }))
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
  .input(type({ billing_group_id: type('string') }))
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
  .input(type({ billing_group_id: type('string'), project: type('string') }))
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
  .input(type({ billing_group_id: type('string') }))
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
  .input(type({ billing_group_id: type('string') }))
  .output(BillingGroupProjectsAssignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

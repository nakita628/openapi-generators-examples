import { os } from '@orpc/server'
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
  .input(v.object({ billing_group_id: v.string() }))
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
  .input(
    v.object({ billing_group_id: v.string(), code: v.pipe(v.string(), v.description('Code')) }),
  )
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
  .input(v.object({ billing_group_id: v.string() }))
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
        v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('Address state or province')),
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
  .input(v.object({ billing_group_id: v.string() }))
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
  .input(v.object({ billing_group_id: v.string() }))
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
    v.object({
      billing_group_id: v.string(),
      invoice_number: v.string(),
      cookie: v.string(),
      project: v.optional(v.string()),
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
    v.object({
      billing_group_id: v.string(),
      invoice_number: v.string(),
      download_cookie: v.string(),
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
  .input(v.object({ billing_group_id: v.string(), invoice_number: v.string() }))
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
  .input(v.object({ billing_group_id: v.string(), invoice_number: v.string() }))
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
  .input(v.object({ billing_group_id: v.string() }))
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
  .input(v.object({ billing_group_id: v.string(), project: v.string() }))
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
  .input(v.object({ billing_group_id: v.string() }))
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
  .input(v.object({ billing_group_id: v.string() }))
  .output(BillingGroupProjectsAssignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateTaxRateRequestSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
  TaxRateResponseSchema,
} from '../components'

export const getTaxRates = os
  .route({
    method: 'GET',
    path: '/tax-rates',
    tags: ['Accounting', 'Tax rates'],
    summary: 'Retrieve a list of tax rates',
    description:
      "Get available tax rates based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 tax rates per request. \nThe default page size is 100.\n:::\n\nThe tax rates are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of tax rates returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Read | `tax-rates:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successDescription: 'List of tax rates',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .meta({ examples: [10] })
        .exactOptional(),
      page_token: PageTokenSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      next_page_token: PageTokenSchema.exactOptional(),
      tax_rates: z.array(TaxRateResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaxRates = os
  .route({
    method: 'POST',
    path: '/tax-rates',
    tags: ['Accounting', 'Tax rates'],
    summary: 'Create a new tax rate',
    description:
      'Add a new tax rate to the list of tax rates that can be applied to your financial records, such as expenses.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 201,
    successDescription:
      'Resource created\n\nOn successful creation, the response returns only the ID of the new resource, even if the resource has more properties.\nTo get all details, use the returned resource ID with a GET request.',
  })
  .input(CreateTaxRateRequestSchema)
  .output(ResourceCreatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaxRatesTaxRateId = os
  .route({
    method: 'GET',
    path: '/tax-rates/{tax_rate_id}',
    tags: ['Accounting', 'Tax rates'],
    summary: 'Retrieve tax rate details',
    description:
      'Get the details of a specific tax rate based on the tax rate ID.\n\nThe details include the tax rate name and percentage, as well as when the tax rate was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Read | `tax-rates:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Tax rate details',
  })
  .input(
    z.object({
      tax_rate_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    }),
  )
  .output(TaxRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTaxRatesTaxRateId = os
  .route({
    method: 'DELETE',
    path: '/tax-rates/{tax_rate_id}',
    tags: ['Accounting', 'Tax rates'],
    summary: 'Delete a tax rate',
    description:
      "Delete a specific tax rate, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nOnce the tax rate is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply it to new financial records (e.g. expenses). \n- Existing records with this tax rate that have not been completed will be marked as invalid, and you'll need to update them to use a different tax rate.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successStatus: 204,
    successDescription: 'Tax rate deleted',
  })
  .input(
    z.object({
      tax_rate_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTaxRatesTaxRateId = os
  .route({
    method: 'PATCH',
    path: '/tax-rates/{tax_rate_id}',
    tags: ['Accounting', 'Tax rates'],
    summary: 'Update tax rate settings',
    description:
      'Update settings for a specific tax rate, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Tax rate updated',
  })
  .input(
    z.object({
      tax_rate_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
      name: z
        .string()
        .min(1)
        .max(20)
        .meta({ description: 'The new name for the tax rate.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

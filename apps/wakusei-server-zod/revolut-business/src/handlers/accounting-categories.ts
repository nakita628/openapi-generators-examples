import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountingCategoryResponseSchema,
  CreateAccountingCategoryRequestSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
} from '../components'

export const getAccountingCategories = os
  .route({
    method: 'GET',
    path: '/accounting-categories',
    tags: ['Accounting', 'Accounting categories'],
    summary: 'Retrieve a list of accounting categories',
    description:
      "Get available accounting categories based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 accounting categories per request. \nThe default page size is 100.\n:::\n\nThe accounting categories are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of accounting categories returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Read | `accounting-categories:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successDescription:
      'List of accounting categories and the next page token if the number of results exceeds the page size',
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
      accounting_categories: z
        .array(AccountingCategoryResponseSchema)
        .meta({ description: 'The list of accounting categories.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCategories = os
  .route({
    method: 'POST',
    path: '/accounting-categories',
    tags: ['Accounting', 'Accounting categories'],
    summary: 'Create an accounting category',
    description:
      'Add a new accounting category to the list of accounting categories that can be assigned to your financial records, such as expenses.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 201,
    successDescription:
      'Resource created\n\nOn successful creation, the response returns only the ID of the new resource, even if the resource has more properties.\nTo get all details, use the returned resource ID with a GET request.',
  })
  .input(CreateAccountingCategoryRequestSchema)
  .output(ResourceCreatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCategoriesAccountingCategoryId = os
  .route({
    method: 'GET',
    path: '/accounting-categories/{accounting_category_id}',
    tags: ['Accounting', 'Accounting categories'],
    summary: 'Retrieve accounting category details',
    description:
      'Get the details of a specific accounting category based on its ID.\n\nThe details include the accounting category name, code, and default tax rate, as well as when the accounting category was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Read | `accounting-categories:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Accounting category details',
  })
  .input(
    z.object({
      accounting_category_id: z.uuid().meta({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
    }),
  )
  .output(AccountingCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingCategoriesAccountingCategoryId = os
  .route({
    method: 'DELETE',
    path: '/accounting-categories/{accounting_category_id}',
    tags: ['Accounting', 'Accounting categories'],
    summary: 'Delete an accounting category',
    description:
      "Delete a specific accounting category, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nOnce the accounting category is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to assign it to new financial records (e.g. expenses). \n- Existing records assigned to this category that have not been completed will be marked as invalid, and you'll need to reassign them to another category.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successStatus: 204,
    successDescription: 'Accounting category deleted',
  })
  .input(
    z.object({
      accounting_category_id: z.uuid().meta({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingCategoriesAccountingCategoryId = os
  .route({
    method: 'PATCH',
    path: '/accounting-categories/{accounting_category_id}',
    tags: ['Accounting', 'Accounting categories'],
    summary: 'Update accounting category settings',
    description:
      'Update settings for a specific accounting category, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Accounting category updated',
  })
  .input(
    z.object({
      accounting_category_id: z.uuid().meta({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
      name: z
        .string()
        .min(1)
        .max(60)
        .meta({
          description: 'The new full name for the accounting category.',
          examples: ['Work From Home equipment'],
        })
        .exactOptional(),
      code: z
        .string()
        .min(1)
        .max(50)
        .meta({ description: 'The new code name for the accounting category.', examples: ['WFH'] })
        .exactOptional(),
      default_tax_rate_id: z
        .uuid()
        .meta({
          description:
            'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
          examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

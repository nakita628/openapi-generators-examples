import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccessInvitationSchema,
  AccountCategorySchema,
  AccountSchema,
  ApiResponseSchema,
  AppSchema,
  AttachmentSchema,
  BankDetailsSchema,
  CashflowSourceSchema,
  ContactOrganizationSchema,
  ContactPersonSchema,
  EstablishmentIdentitySchema,
  ExportEntitySchema,
  InvoiceSchema,
  JsonWebTokenSchema,
  PaymentSchema,
  PolicyProfileSchema,
  ProductCategorySchema,
  ProductSchema,
  ProductStockSchema,
  PurchaseSchema,
  QuoteSchema,
  ReconciliationSchema,
  RecurringInvoiceSchema,
  RelationshipSchema,
  RuleSchema,
  SEPAMandateSchema,
  SalesDocumentModelSchema,
  SalesLineSchema,
  SinaoOrganizationSchema,
  TransactionSchema,
  UserSchema,
} from './components'

export const contract = {
  getApps: oc
    .route({
      method: 'GET',
      path: '/apps',
      tags: ['Applications'],
      summary: 'List apps',
      description: 'Get all apps',
      successDescription: 'search results',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AppSchema)),
  postApps: oc
    .route({
      method: 'POST',
      path: '/apps',
      tags: ['hidden'],
      summary: 'Create an app',
      description: 'Create a new `App` with their organization profile',
      successDescription: 'Success',
    })
    .input(z.object({ organization_name: z.string().regex(/\/^.*[a-z]+.*$\/i/) }))
    .output(AppSchema),
  getAppsAccessInviteAccessToken: oc
    .route({
      method: 'GET',
      path: '/apps/access/invite/{accessToken}',
      tags: ['hidden'],
      summary: 'Get invitation informations',
      description: 'Get infos of an invitation request. Returns an `AccessInvitation` object',
      successDescription: 'Success',
    })
    .input(z.object({ accessToken: z.string() }))
    .output(AccessInvitationSchema),
  deleteAppsAccessInviteAccessToken: oc
    .route({
      method: 'DELETE',
      path: '/apps/access/invite/{accessToken}',
      tags: ['hidden'],
      summary: 'Delete an invitation from token',
      description: 'Remove an invitation from token',
      successDescription: 'successful operation',
    })
    .input(z.object({ accessToken: z.string() }))
    .output(ApiResponseSchema),
  postAppsAccessInviteAccessTokenRegister: oc
    .route({
      method: 'POST',
      path: '/apps/access/invite/{accessToken}/register',
      tags: ['hidden'],
      summary: 'Create an User by invitation',
      description: 'Registration for an invited user',
      successDescription: 'Success',
    })
    .input(
      z.object({
        accessToken: z.string(),
        password: z.string(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        cgu: z.stringbool(),
      }),
    )
    .output(UserSchema),
  getAppsAppId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}',
      tags: ['Applications'],
      summary: 'Get an app',
      description: 'Get app informations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(AppSchema),
  getAppsAppIdAccess: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/access',
      tags: ['hidden'],
      summary: 'Get policies for an app',
      description: 'Get all policies for an app. Manage access for users',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PolicyProfileSchema)),
  getAppsAppIdAccessInvite: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/access/invite',
      tags: ['hidden'],
      summary: 'List invitations',
      description: 'Get all sent invitations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccessInvitationSchema)),
  postAppsAppIdAccessInvite: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/access/invite',
      tags: ['hidden'],
      summary: 'Invite an user',
      description: 'Invites a user to access the organization panel',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        email: z.string(),
        policy_profile_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        civility: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .output(AccessInvitationSchema),
  deleteAppsAppIdAccessInviteId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/access/invite/{id}',
      tags: ['hidden'],
      summary: 'Delete an invitation',
      description: 'Remove an invitation',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdAccessProfiles: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/access/profiles',
      tags: ['hidden'],
      summary: 'Get profiles',
      description: 'Get all profiles',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(PolicyProfileSchema)),
  getAppsAppIdAccessUserId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/access/{userId}',
      tags: ['hidden'],
      summary: 'Get police for an user',
      description: 'Find policy profile for an user on an app',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        userId: z.string(),
      }),
    )
    .output(PolicyProfileSchema),
  postAppsAppIdAccessUserId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/access/{userId}',
      tags: ['hidden'],
      summary: 'Update police for an user',
      description: 'Update police for an user on an app',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        userId: z.string(),
        policy_profile_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    )
    .output(PolicyProfileSchema),
  deleteAppsAppIdAccessUserId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/access/{userId}',
      tags: ['hidden'],
      summary: 'Delete police for an user',
      description: 'Cancel access for an user on an app',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        userId: z.string(),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdAccountcategories: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/accountcategories/',
      tags: ['AccountCategories'],
      summary: 'List categories',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccountCategorySchema)),
  postAppsAppIdAccountcategories: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accountcategories/',
      tags: ['AccountCategories'],
      summary: 'Create a category',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(AccountCategorySchema),
  getAppsAppIdAccountcategoriesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/accountcategories/{id}',
      tags: ['AccountCategories'],
      summary: 'Get a category',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(AccountCategorySchema),
  postAppsAppIdAccountcategoriesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accountcategories/{id}',
      tags: ['AccountCategories'],
      summary: 'Update a category',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(AccountCategorySchema),
  deleteAppsAppIdAccountcategoriesId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/accountcategories/{id}',
      tags: ['AccountCategories'],
      summary: 'Remove a category',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdAccountingEntries: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/accounting_entries/',
      tags: ['Entries'],
      summary: 'List accounting entries',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccountSchema)),
  getAppsAppIdAccounts: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/accounts/',
      tags: ['Accounts'],
      summary: 'List Account',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccountSchema)),
  postAppsAppIdAccounts: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accounts/',
      tags: ['Accounts'],
      summary: 'Create a Account',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        journalcode: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        keywords: z.string().exactOptional(),
        accounting_number: z.string().exactOptional(),
        is_cashflow: z.stringbool().exactOptional(),
        is_sales: z.stringbool().exactOptional(),
        is_purchase: z.stringbool().exactOptional(),
      }),
    )
    .output(AccountSchema),
  postAppsAppIdAccountsBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accounts/batch',
      tags: ['hidden'],
      summary: 'Create many accounts',
      description: 'Create many accounts',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AccountSchema),
        ),
      }),
    )
    .output(AccountSchema),
  getAppsAppIdAccountsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/accounts/{id}',
      tags: ['Accounts'],
      summary: 'Get a Account',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(AccountSchema),
  postAppsAppIdAccountsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accounts/{id}',
      tags: ['Accounts'],
      summary: 'Update a Account',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        journalcode: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        keywords: z.string().exactOptional(),
        accounting_number: z.string().exactOptional(),
        is_cashflow: z.stringbool().exactOptional(),
        is_sales: z.stringbool().exactOptional(),
        is_purchase: z.stringbool().exactOptional(),
      }),
    )
    .output(AccountSchema),
  deleteAppsAppIdAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/accounts/{id}',
      tags: ['Accounts'],
      summary: 'Remove a Account',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdApikeys: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/apikeys',
      tags: ['Applications'],
      summary: 'Get all api keys',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  postAppsAppIdApikeys: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/apikeys',
      tags: ['Applications'],
      summary: 'Create new API key',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string(),
        api_partner_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteAppsAppIdApikeysId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/apikeys/{id}',
      tags: ['Applications'],
      summary: 'Remove an api key',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.string(),
      }),
    ),
  getAppsAppIdApipartners: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/apipartners',
      tags: ['Applications'],
      summary: 'Get all api parners',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getAppsAppIdAttachments: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/attachments',
      tags: ['Attachments'],
      summary: 'List attachments',
      description: 'Get list of attachments',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AttachmentSchema)),
  postAppsAppIdAttachments: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/attachments',
      tags: ['Attachments'],
      summary: 'Attach a file on an object',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.enum(['none', 'purchase', 'invoice', 'quote', 'transaction', 'relationship']),
        attachable_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        file: z.file().exactOptional(),
      }),
    ),
  putAppsAppIdAttachments: oc
    .route({
      method: 'PUT',
      path: '/apps/{appId}/attachments',
      tags: ['Attachments'],
      summary: 'Recreate S.A.P attestations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdAttachmentsDownload: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/attachments/download',
      tags: ['attachments'],
      summary: 'Download a list of attachments in pdf into a .zip file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.string(),
        type: z.literal('sap'),
      }),
    ),
  getAppsAppIdAttachmentsSapDownload: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/attachments/sap-download',
      tags: ['attachments'],
      summary: 'Download a list of SAP attestations in pdf into a .zip file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.string(),
        type: z.literal('sap'),
      }),
    ),
  getAppsAppIdAttachmentsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/attachments/{id}',
      tags: ['Attachments'],
      summary: 'Get attachment by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  deleteAppsAppIdAttachmentsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/attachments/{id}',
      tags: ['Attachments'],
      summary: 'Detach a file from id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdAttachmentsIdPdf: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/attachments/{id}/pdf',
      tags: ['attachments'],
      summary: 'Download the attachment as pdf',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        random: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdBankdetails: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/bankdetails',
      tags: ['BankDetails'],
      summary: 'List BankDetails',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(BankDetailsSchema)),
  postAppsAppIdBankdetails: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/bankdetails',
      tags: ['BankDetails'],
      summary: 'Create a BankDetails',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        bic: z.string().exactOptional(),
      }),
    )
    .output(BankDetailsSchema),
  getAppsAppIdBankdetailsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/bankdetails/{id}',
      tags: ['BankDetails'],
      summary: 'Get a BankDetails',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(BankDetailsSchema),
  postAppsAppIdBankdetailsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/bankdetails/{id}',
      tags: ['BankDetails'],
      summary: 'Update a BankDetails',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        bic: z.string().exactOptional(),
      }),
    )
    .output(BankDetailsSchema),
  deleteAppsAppIdBankdetailsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/bankdetails/{id}',
      tags: ['BankDetails'],
      summary: 'Remove a BankDetails',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdBanks: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/',
      tags: ['hidden'],
      summary: 'List banks connected to bankin',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({})),
  deleteAppsAppIdBanks: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/banks/',
      tags: ['hidden'],
      summary: 'Remove a Bankin synchronization',
      description:
        'The deletion of the account is irreversible, it will not be possible to resume synchronization as it is afterwards. - If transactions have been exported to accounting or used as payment, the CashflowSource will be left as it is. Resuming synchronization will remain impossible. If you re-import the account, a new CashflowSource will be created and transactions will therefore be duplicated. - Otherwise, if the CashflowSource was not used, it as well as its transactions will be deleted',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        item_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({})),
  getAppsAppIdBanksConnect: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/connect',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to connect a bank with Sinao',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ url: z.url().exactOptional() })),
  postAppsAppIdBanksSynchronize: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/banks/synchronize',
      tags: ['hidden'],
      summary: 'Triggers synchronization at Bankin then synchronizes transactions with Sinao',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_incremential: z.stringbool().exactOptional(),
      }),
    )
    .output(CashflowSourceSchema),
  getAppsAppIdBanksIdFunnelEdit: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/{id}/funnel/edit',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to edit password',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ url: z.url().exactOptional() })),
  getAppsAppIdBanksIdFunnelSync: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/{id}/funnel/sync',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to start manually a synchronization (SCA)',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ url: z.url().exactOptional() })),
  getAppsAppIdBanksIdFunnelValidate: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/{id}/funnel/validate',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to validate a pro item (SCA)',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ url: z.url().exactOptional() })),
  postAppsAppIdBanksIdSelectAccounts: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/banks/{id}/select_accounts',
      tags: ['hidden'],
      summary: 'Select accounts to synchronize',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        bank_account_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(CashflowSourceSchema),
  getAppsAppIdCashflowsources: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/cashflowsources/',
      tags: ['Sources'],
      summary: 'List CashflowSource',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CashflowSourceSchema)),
  postAppsAppIdCashflowsources: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/cashflowsources/',
      tags: ['Sources'],
      summary: 'Create a CashflowSource',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        identifiant: z.string().exactOptional(),
        type: z.enum(['bank', 'cashdesk', 'waiting']).exactOptional(),
        balance_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        account_type: z
          .enum([
            'checking',
            'card',
            'savings',
            'special',
            'securities',
            'loan',
            'life_insurance',
            'unknown',
            'pending',
            'share_savings_plan',
          ])
          .exactOptional(),
        parent_cashflow_source_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(CashflowSourceSchema),
  getAppsAppIdCashflowsourcesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/cashflowsources/{id}',
      tags: ['Sources'],
      summary: 'Get a CashflowSource',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CashflowSourceSchema),
  postAppsAppIdCashflowsourcesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/cashflowsources/{id}',
      tags: ['Sources'],
      summary: 'Update a CashflowSource',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        identifiant: z.string().exactOptional(),
        type: z.enum(['bank', 'cashdesk', 'waiting']).exactOptional(),
        balance_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        account_type: z
          .enum([
            'checking',
            'card',
            'savings',
            'special',
            'securities',
            'loan',
            'life_insurance',
            'unknown',
            'pending',
            'share_savings_plan',
          ])
          .exactOptional(),
        parent_cashflow_source_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(CashflowSourceSchema),
  deleteAppsAppIdCashflowsourcesId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/cashflowsources/{id}',
      tags: ['Sources'],
      summary: 'Remove a CashflowSource',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdContactsMerge: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/contacts/merge',
      tags: ['hidden'],
      summary: 'Merge many contacts',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contacts: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  id: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .exactOptional(),
                  type: z.enum(['organization', 'person']).exactOptional(),
                }),
              ),
            )
            .nullable(),
        ),
      }),
    ),
  postAppsAppIdEmailBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/email/batch',
      tags: ['Emails'],
      summary: 'Send emails',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        from: z.email().exactOptional(),
        messages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                content: z.string().exactOptional(),
                documents: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .exactOptional(),
                        type: z.enum(['invoice', 'quote', 'attachment']).exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                recipients: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.email()),
                  )
                  .exactOptional(),
                recipients_bcc: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.email()),
                  )
                  .exactOptional(),
                recipients_cc: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.email()),
                  )
                  .exactOptional(),
                title: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        need_copy_bcc: z.stringbool().default(false).exactOptional(),
      }),
    ),
  postAppsAppIdEmailDocument: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/email/document',
      tags: ['Emails'],
      summary: 'Send an email',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        from: z.email().exactOptional(),
        recipients: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.email()),
        ),
        recipients_cc: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email()),
          )
          .exactOptional(),
        recipients_bcc: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email()),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        body: z.string().exactOptional(),
        documents: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              id: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              type: z.enum(['invoice', 'quote', 'attachment']).exactOptional(),
            }),
          ),
        ),
        need_copy_bcc: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getAppsAppIdEstablishmentsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/establishments/{id}',
      tags: ['Establishments'],
      summary: 'Get an establishment',
      description: 'Get an establishment by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(EstablishmentIdentitySchema),
  postAppsAppIdEstablishmentsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/establishments/{id}',
      tags: ['Establishments'],
      summary: 'Update an establishment',
      description: 'Update an establishment by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        phones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        nic: z
          .string()
          .regex(/\/^[0-9]{5}$\/i/)
          .nullable()
          .exactOptional(),
        place: z
          .object({
            administrative_area_level1: z.string().exactOptional(),
            administrative_area_level2: z.string().exactOptional(),
            administrative_area_level3: z.string().exactOptional(),
            country: z.string().exactOptional(),
            countryiso2: z.string().exactOptional(),
            formatted_address: z
              .string()
              .meta({ description: 'Address formatted for intelligent analysis by google maps' })
              .exactOptional(),
            latitude: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            locality: z.string().exactOptional(),
            longitude: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            postal_code: z.string().exactOptional(),
            route: z.string().exactOptional(),
            route2: z.string().exactOptional(),
            street_number: z.string().exactOptional(),
            sublocality: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(EstablishmentIdentitySchema),
  deleteAppsAppIdEstablishmentsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/establishments/{id}',
      tags: ['Establishments'],
      summary: 'Remove an establishment',
      description: 'Remove an establishment',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdExports: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports',
      tags: ['Exports'],
      summary: 'List ExportEntity',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ExportEntitySchema)),
  postAppsAppIdExports: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/exports',
      tags: ['Exports'],
      summary: 'Create a ExportEntity',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        until: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ExportEntitySchema),
  getAppsAppIdExportsAcdCompta: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports/acd_compta',
      tags: ['Exports', 'ACD'],
      summary: 'Get the ACD UUID for authentification',
      description: 'If response UUID is empty, you must register your identifiants.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ uuid: z.string().exactOptional() })),
  postAppsAppIdExportsAcdCompta: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/exports/acd_compta',
      tags: ['Exports', 'ACD'],
      summary: 'Register ACD identifiants',
      description:
        'Sinao will try to connect ACD authentification with your ids. If succed, Sinao will store your ids.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        login: z.string(),
        password: z.string(),
        base: z.string().regex(/\/^3[A-Z]{3,}$\/i/),
        cnx: z.string(),
      }),
    )
    .output(z.object({ uuid: z.string().exactOptional() })),
  getAppsAppIdExportsDownload: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports/download',
      tags: ['Exports'],
      summary: 'Download the export entity as zip',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['universal', 'quadra', 'fiducial', 'acd']).exactOptional(),
        export_entities_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        since_last: z.stringbool().exactOptional(),
      }),
    ),
  getAppsAppIdExportsMonths: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports/months',
      tags: ['Exports'],
      summary: 'List ExportEntity',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(ExportEntitySchema)),
  getAppsAppIdExportsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports/{id}',
      tags: ['Exports'],
      summary: 'Get a ExportEntity',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ExportEntitySchema),
  deleteAppsAppIdExportsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/exports/{id}',
      tags: ['Exports'],
      summary: 'Remove a ExportEntity',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdInvoices: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices',
      tags: ['Invoices'],
      summary: 'List invoices',
      description: 'Get list of invoices',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(InvoiceSchema)),
  postAppsAppIdInvoices: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices',
      tags: ['Invoices'],
      summary: 'Create an invoice',
      description:
        'Create a new invoice with an Organization or a Person. Relationship store notes, metadata and accounting settings parameters',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_infos: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                address2: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  })
                  .exactOptional(),
                details: z.string().nullable().exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Customer name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        third_account: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Third account name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        content: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SalesLineSchema),
          )
          .exactOptional(),
        columns: z
          .object({
            amount: z.string().exactOptional(),
            designation: z.string().exactOptional(),
            discount: z.string().exactOptional(),
            due: z.string().exactOptional(),
            info_total_quantity: z.string().exactOptional(),
            quantity: z.string().exactOptional(),
            quantity_name: z.string().exactOptional(),
            subtotal: z.string().exactOptional(),
            vat_percent: z.string().exactOptional(),
          })
          .exactOptional(),
        reference: z.string().nullable().exactOptional(),
        discount: z
          .object({
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            name: z.string().exactOptional(),
            percent: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().nullable().exactOptional(),
        bank_details_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().nullable().exactOptional(),
            exempted: z
              .stringbool()
              .meta({ description: 'specify if exempted or not' })
              .exactOptional(),
            reason: z
              .string()
              .nullable()
              .meta({ description: 'example : micro for microentrepreneur' })
              .exactOptional(),
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        downpayments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        downpayment_cash: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        avoid_of: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        delivered_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        payment_period: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .default(30),
          )
          .exactOptional(),
        payment_methods: z.string().default('virement bancaire, chèque').exactOptional(),
        number_from_other_software: z.string().exactOptional(),
      }),
    )
    .output(InvoiceSchema),
  postAppsAppIdInvoicesBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/batch',
      tags: ['Invoices'],
      summary: 'Create or update many invoices',
      description: 'Create or update many invoices',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InvoiceSchema),
        ),
      }),
    )
    .output(InvoiceSchema),
  deleteAppsAppIdInvoicesBatch: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/invoices/batch',
      tags: ['Invoices'],
      summary: 'Delete many invoices',
      description: 'Delete many invoices',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdInvoicesDownload: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices/download',
      tags: ['Invoices'],
      summary: 'Download a list of invoices in pdf into a .zip file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    ),
  postAppsAppIdInvoicesFresh: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/fresh',
      tags: ['Invoices'],
      summary: 'Regenerate pdf and recalcul amounts of invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(z.object({})),
  getAppsAppIdInvoicesNextnumber: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices/nextnumber',
      tags: ['Invoices'],
      summary: 'Get the next invoice number for preview',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        written_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  getAppsAppIdInvoicesStatistics: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices/statistics',
      tags: ['Invoices'],
      summary: 'Obtain statistics about invoices',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getAppsAppIdInvoicesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Get an invoice',
      description: 'Get an Sales/Invoice object by Id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InvoiceSchema),
  postAppsAppIdInvoicesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Update an invoice',
      description: 'Update an invoice by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_infos: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                address2: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  })
                  .exactOptional(),
                details: z.string().nullable().exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Customer name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        third_account: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Third account name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        content: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SalesLineSchema),
          )
          .exactOptional(),
        columns: z
          .object({
            amount: z.string().exactOptional(),
            designation: z.string().exactOptional(),
            discount: z.string().exactOptional(),
            due: z.string().exactOptional(),
            info_total_quantity: z.string().exactOptional(),
            quantity: z.string().exactOptional(),
            quantity_name: z.string().exactOptional(),
            subtotal: z.string().exactOptional(),
            vat_percent: z.string().exactOptional(),
          })
          .exactOptional(),
        reference: z.string().nullable().exactOptional(),
        discount: z
          .object({
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            name: z.string().exactOptional(),
            percent: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().nullable().exactOptional(),
        bank_details_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().nullable().exactOptional(),
            exempted: z
              .stringbool()
              .meta({ description: 'specify if exempted or not' })
              .exactOptional(),
            reason: z
              .string()
              .nullable()
              .meta({ description: 'example : micro for microentrepreneur' })
              .exactOptional(),
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        downpayments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        downpayment_cash: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        avoid_of: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        delivered_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        payment_period: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .default(30),
          )
          .exactOptional(),
        payment_methods: z.string().default('virement bancaire, chèque').exactOptional(),
      }),
    )
    .output(InvoiceSchema),
  deleteAppsAppIdInvoicesId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Remove an invoice',
      description: 'Remove an invoice by id : only for draft',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  postAppsAppIdInvoicesIdAttach: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/{id}/attach',
      tags: ['Invoices'],
      summary: 'Attach a file at an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file: z.file().exactOptional(),
      }),
    ),
  deleteAppsAppIdInvoicesIdAttach: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/invoices/{id}/attach',
      tags: ['Invoices'],
      summary: 'Detach a file at an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postAppsAppIdInvoicesIdAvoid: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/{id}/avoid',
      tags: ['Invoices'],
      summary: 'Create a creditnote on an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdInvoicesIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/{id}/duplicate',
      tags: ['Invoices'],
      summary: 'Duplicate an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdInvoicesIdFinalize: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/{id}/finalize',
      tags: ['Invoices'],
      summary: 'Finalize an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        force_date: z.stringbool().exactOptional(),
      }),
    ),
  getAppsAppIdInvoicesIdPdf: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices/{id}/pdf',
      tags: ['Invoices'],
      summary: 'Download the invoice as pdf',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    ),
  getAppsAppIdInvoicesIdPreviewJpg: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices/{id}/preview.jpg',
      tags: ['Invoices'],
      summary: 'Download invoice as jpeg',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        template: z.string().nullable().exactOptional(),
        disable_cache: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
        base64: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
      }),
    ),
  postAppsAppIdInvoicesIdTag: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/{id}/tag',
      tags: ['Invoices'],
      summary: 'Add a tag on an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tag: z.string().exactOptional(),
      }),
    ),
  deleteAppsAppIdInvoicesIdTag: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/invoices/{id}/tag',
      tags: ['Invoices'],
      summary: 'Delete a tag on an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tag: z.string().exactOptional(),
      }),
    ),
  postAppsAppIdInvoicesIdUpdatestatus: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/invoices/{id}/updatestatus',
      tags: ['Invoices'],
      summary: 'Update the status of an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z.enum(['draft', 'final', 'paid']).exactOptional(),
      }),
    ),
  getAppsAppIdLogsAutoreconcile: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/logs/autoreconcile/',
      tags: ['hidden'],
      summary: 'List autoreconciliation logs',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
  postAppsAppIdLogsAutoreconcile: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/logs/autoreconcile/',
      tags: ['hidden'],
      summary: 'Start force autoreconciliation',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  deleteAppsAppIdLogsAutoreconcile: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/logs/autoreconcile/',
      tags: ['hidden'],
      summary: 'Clear autoreconciliation logs',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdOrganization: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/organization',
      tags: ['Organization profile'],
      summary: 'Get organization profile for current app',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(SinaoOrganizationSchema)),
  postAppsAppIdOrganization: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/organization',
      tags: ['Organization profile'],
      summary: 'Update organization profile for current app',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .regex(/\/^.*[a-z]+.*$\/i/)
          .exactOptional(),
        billing_name: z.string().exactOptional(),
        logo: z.union([z.string(), z.url()]).exactOptional(),
        legal_form: z.string().exactOptional(),
        country_iso2: z.string().exactOptional(),
        founding_date: z.iso.date().exactOptional(),
        founding_location: z.string().exactOptional(),
        dissolution_date: z.iso.date().exactOptional(),
        closeaccounting_period: z.string().exactOptional(),
        national_id: z.string().exactOptional(),
        trade_directory_registration: z.string().exactOptional(),
        vat_id: z.string().nullable().exactOptional(),
        code_naf: z
          .string()
          .regex(/\/^[0-9]+[a-z]$\/i/)
          .nullable()
          .exactOptional(),
        number_of_employees: z.string().exactOptional(),
        industry: z.string().exactOptional(),
        slogan: z.string().exactOptional(),
        rcs: z.string().exactOptional(),
        greffe: z.string().exactOptional(),
        sap_number_registration: z
          .string()
          .regex(/\/^SAP[0-9]{9}$\/i/)
          .nullable()
          .exactOptional(),
        sap_activities: z.string().nullable().exactOptional(),
        sap_date_registration: z
          .string()
          .regex(/\/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$\/i/)
          .nullable()
          .exactOptional(),
        capital: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(SinaoOrganizationSchema),
  getAppsAppIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/organizations',
      tags: ['Organizations'],
      summary: 'List organizations',
      description: 'List all organizations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ContactOrganizationSchema)),
  postAppsAppIdOrganizations: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/organizations',
      tags: ['Organizations'],
      summary: 'Create an organization',
      description:
        'Create a contact organization. This organization will be automatically completed and updated by public data. The public profile will be automatically find by NationalID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().regex(/\/^.*[a-z0-9]+.*$\/i/),
        billing_name: z.string().exactOptional(),
        logo: z.union([z.string(), z.url()]).exactOptional(),
        legal_form: z.string().exactOptional(),
        country_iso2: z.string().exactOptional(),
        founding_date: z.iso.date().exactOptional(),
        founding_location: z.string().exactOptional(),
        dissolution_date: z.iso.date().exactOptional(),
        vat_system: z.string().exactOptional(),
        closeaccounting_period: z.string().exactOptional(),
        national_id: z.string().exactOptional(),
        vat_id: z.string().nullable().exactOptional(),
        code_naf: z
          .string()
          .regex(/\/^[0-9]{4}[a-z]$\/i/)
          .nullable()
          .exactOptional(),
        number_of_employees: z.string().exactOptional(),
        slogan: z.string().exactOptional(),
        rcs: z.string().exactOptional(),
        greffe: z.string().exactOptional(),
        capital: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ContactOrganizationSchema),
  postAppsAppIdOrganizationsBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/organizations/batch',
      tags: ['Organizations'],
      summary: 'Create multiple organizations',
      description:
        'Create a contact organization. This organization will be automatically completed and updated by public data. The public profile will be automatically find by NationalID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ContactOrganizationSchema),
        ),
      }),
    )
    .output(ContactOrganizationSchema),
  getAppsAppIdOrganizationsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/organizations/{id}',
      tags: ['Organizations'],
      summary: 'Get an organization',
      description: 'Get an organization by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactOrganizationSchema),
  postAppsAppIdOrganizationsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/organizations/{id}',
      tags: ['Organizations'],
      summary: 'Update an organization',
      description: 'Update an organization by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .regex(/\/^.*[a-z]+.*$\/i/)
          .exactOptional(),
        billing_name: z.string().exactOptional(),
        logo: z.union([z.string(), z.url()]).exactOptional(),
        legal_form: z.string().exactOptional(),
        country_iso2: z.string().exactOptional(),
        founding_date: z.iso.date().exactOptional(),
        founding_location: z.string().exactOptional(),
        dissolution_date: z.iso.date().exactOptional(),
        vat_system: z.string().exactOptional(),
        closeaccounting_period: z.string().exactOptional(),
        national_id: z.string().exactOptional(),
        vat_id: z.string().nullable().exactOptional(),
        code_naf: z
          .string()
          .regex(/\/^[0-9]{4}[a-z]$\/i/)
          .nullable()
          .exactOptional(),
        number_of_employees: z.string().exactOptional(),
        slogan: z.string().exactOptional(),
        rcs: z.string().exactOptional(),
        greffe: z.string().exactOptional(),
        capital: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ContactOrganizationSchema),
  deleteAppsAppIdOrganizationsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/organizations/{id}',
      tags: ['Organizations'],
      summary: 'Remove an organization',
      description: 'Remove an organization',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdOrganizationsIdRestore: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/organizations/{id}/restore',
      tags: ['Organizations'],
      summary: 'Restore an organization',
      description: 'Restore an organization by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactOrganizationSchema),
  getAppsAppIdPayments: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/payments',
      tags: ['Payments'],
      summary: 'List payments',
      description: 'Get list of payments',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PaymentSchema)),
  getAppsAppIdPaymentsRecipeBook: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/payments/recipe_book',
      tags: ['Payments'],
      summary: 'Get the recipe book',
      description: 'Get a Payment object by Id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdPaymentsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/payments/{id}',
      tags: ['Payments'],
      summary: 'Get a payment',
      description: 'Get a Payment object by Id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PaymentSchema),
  deleteAppsAppIdPaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/payments/{id}',
      tags: ['Payments'],
      summary: 'Remove a payment',
      description: 'Remove a payment by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdPersons: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/persons',
      tags: ['Persons'],
      summary: 'List persons',
      description: 'Get all persons',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ContactPersonSchema)),
  postAppsAppIdPersons: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/persons',
      tags: ['Persons'],
      summary: 'Create a person',
      description: 'Create a new person. Represent a private contact',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        civility: z.string().exactOptional(),
        lastname: z.string(),
        firstname: z.string().exactOptional(),
        picture: z.union([z.string(), z.url()]).exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ContactPersonSchema),
  postAppsAppIdPersonsBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/persons/batch',
      tags: ['Persons'],
      summary: 'Create multiple persons',
      description: 'Create a new person. Represent a private contact',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ContactPersonSchema),
        ),
      }),
    )
    .output(ContactPersonSchema),
  getAppsAppIdPersonsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/persons/{id}',
      tags: ['Persons'],
      summary: 'Get a person',
      description: 'Get a person by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactPersonSchema),
  postAppsAppIdPersonsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/persons/{id}',
      tags: ['Persons'],
      summary: 'Update a person',
      description: 'Update a person by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        civility: z.string().nullable().exactOptional(),
        lastname: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        picture: z.union([z.string(), z.url()]).exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ContactPersonSchema),
  deleteAppsAppIdPersonsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/persons/{id}',
      tags: ['Persons'],
      summary: 'Remove a person',
      description: 'Remove an person',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdPersonsIdRestore: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/persons/{id}/restore',
      tags: ['Persons'],
      summary: 'Restore a person',
      description: 'Restore a person by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactPersonSchema),
  getAppsAppIdPing: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/ping',
      tags: ['hidden'],
      summary: 'Ping app web hostname',
      description: 'Try if a specific app is online',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdProductcategory: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/productcategory',
      tags: ['hidden'],
      summary: 'List product categories',
      description: 'Get list of product categories',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ProductCategorySchema)),
  postAppsAppIdProductcategory: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/productcategory',
      tags: ['hidden'],
      summary: 'Create a product category',
      description: 'Create a new product category',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string(),
        image: z.union([z.file(), z.url()]).exactOptional(),
        parent_category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(ProductCategorySchema),
  getAppsAppIdProductcategoryId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/productcategory/{id}',
      tags: ['hidden'],
      summary: 'Get a product category',
      description: 'Get a Product category object by Id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ProductCategorySchema),
  postAppsAppIdProductcategoryId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/productcategory/{id}',
      tags: ['hidden'],
      summary: 'Update a product category',
      description: 'Update a product category by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string(),
        image: z.union([z.file(), z.url()]).exactOptional(),
        parent_category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(ProductCategorySchema),
  deleteAppsAppIdProductcategoryId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/productcategory/{id}',
      tags: ['hidden'],
      summary: 'Remove a product category',
      description: 'Remove a product category by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdProducts: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/products',
      tags: ['Products'],
      summary: 'List products',
      description: 'Get list of products',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ProductSchema)),
  postAppsAppIdProducts: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/products',
      tags: ['Products'],
      summary: 'Create a product',
      description: 'Create a new product',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_accurately: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vat_percent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        image: z.union([z.file(), z.url()]).exactOptional(),
        lifetime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        type: z.enum(['product', 'service']).exactOptional(),
        quantity_name: z.string().exactOptional(),
        reference: z.string().exactOptional(),
        account_id: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ProductSchema),
  postAppsAppIdProductsBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/products/batch',
      tags: ['Products'],
      summary: 'Create multiple products',
      description: 'Create a new product',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ProductSchema),
        ),
      }),
    )
    .output(ProductSchema),
  getAppsAppIdProductsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/products/{id}',
      tags: ['Products'],
      summary: 'Get a product',
      description: 'Get a Product object by Id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ProductSchema),
  postAppsAppIdProductsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/products/{id}',
      tags: ['Products'],
      summary: 'Update a product',
      description: 'Update a product by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_accurately: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vat_percent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        image: z.union([z.file(), z.url()]).exactOptional(),
        lifetime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        type: z.enum(['product', 'service']).exactOptional(),
        quantity_name: z.string().exactOptional(),
        reference: z.string().exactOptional(),
        account_id: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ProductSchema),
  deleteAppsAppIdProductsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/products/{id}',
      tags: ['Products'],
      summary: 'Remove a product',
      description: 'Remove a product by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  postAppsAppIdProductsIdAttach: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/products/{id}/attach',
      tags: ['Products'],
      summary: 'Attach a file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file: z.file().exactOptional(),
      }),
    ),
  deleteAppsAppIdProductsIdAttach: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/products/{id}/attach',
      tags: ['Products'],
      summary: 'Detach a file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getAppsAppIdProductstocks: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/productstocks',
      tags: ['Stocks'],
      summary: 'List stocks',
      description: 'Get list of stocks',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ProductStockSchema)),
  postAppsAppIdProductstocks: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/productstocks',
      tags: ['Stocks'],
      summary: 'Create a stocks',
      description: 'Create a new stocks',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        product_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        purchase_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bar_code: z.string().exactOptional(),
        location: z.string().exactOptional(),
        entered_at: z.iso.datetime({ offset: true }).exactOptional(),
        expired_at: z.iso.datetime({ offset: true }).exactOptional(),
        cost_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        use_duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(ProductStockSchema),
  getAppsAppIdProductstocksId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/productstocks/{id}',
      tags: ['Stocks'],
      summary: 'Get a stocks',
      description: 'Get a Product object by Id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ProductStockSchema),
  postAppsAppIdProductstocksId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/productstocks/{id}',
      tags: ['Stocks'],
      summary: 'Update a stocks',
      description: 'Update a stocks by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        purchase_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bar_code: z.string().exactOptional(),
        location: z.string().exactOptional(),
        entered_at: z.iso.datetime({ offset: true }).exactOptional(),
        expired_at: z.iso.datetime({ offset: true }).exactOptional(),
        cost_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        use_duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(ProductStockSchema),
  deleteAppsAppIdProductstocksId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/productstocks/{id}',
      tags: ['Stocks'],
      summary: 'Remove a stocks',
      description: 'Remove a stocks by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  postAppsAppIdProductstocksIdDestruct: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/productstocks/{id}/destruct',
      tags: ['Stocks'],
      summary: 'Destruct a quantity of stock (forgotten, destructed, expirated stock...)',
      description: 'Update a stocks by id to reduce quantity of stocks',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        comment: z.string().exactOptional(),
      }),
    )
    .output(ProductStockSchema),
  postAppsAppIdProductstocksIdRentalBack: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/productstocks/{id}/rental/back',
      tags: ['Stocks'],
      summary: 'Consider part of the stock as back',
      description: 'Update the amount of stocks available through the return of rented stocks',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        current_return_date: z.iso.datetime({ offset: true }).default('now').exactOptional(),
        use_duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        comment: z.string().exactOptional(),
      }),
    )
    .output(ProductStockSchema),
  postAppsAppIdProductstocksIdRentalExit: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/productstocks/{id}/rental/exit',
      tags: ['Stocks'],
      summary: 'Consider part of the stock as rented',
      description: 'Updates the quantity of available stocks and provides for a stocks return date',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        future_return_date: z.iso.datetime({ offset: true }).exactOptional(),
        comment: z.string().exactOptional(),
      }),
    )
    .output(ProductStockSchema),
  getAppsAppIdPurchases: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/purchases',
      tags: ['Purchases'],
      summary: 'List purchases',
      description: 'Get list of purchases',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['account', 'supplier', 'balance'])),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PurchaseSchema)),
  postAppsAppIdPurchases: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/purchases',
      tags: ['Purchases'],
      summary: 'Create a purchase',
      description:
        'Create a new purchase with an Organization. Relationship store notes, metadata and accounting settings parameters',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        invoice: z.file().exactOptional(),
        account_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        supplier_organization_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        supplier_name: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_tax: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        vat_detail: z.object({}).exactOptional(),
        billed_at: z.iso.date().exactOptional(),
        comment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        vat_repayment: z.enum(['payment', 'billing']).exactOptional(),
        payment_deadline_at: z.iso.date().nullable().exactOptional(),
        payment_account_number: z.string().nullable().exactOptional(),
        payment_routing_number: z.string().nullable().exactOptional(),
        payment_swift: z.string().nullable().exactOptional(),
        payment_iban: z.string().nullable().exactOptional(),
      }),
    )
    .output(PurchaseSchema),
  postAppsAppIdPurchasesBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/purchases/batch',
      tags: ['Purchases'],
      summary: 'Create or update many purchases',
      description: 'Create or update many purchases',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PurchaseSchema),
        ),
      }),
    )
    .output(PurchaseSchema),
  deleteAppsAppIdPurchasesBatch: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/purchases/batch',
      tags: ['Purchases'],
      summary: 'Delete many purchases',
      description: 'Delete many purchases',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdPurchasesDownload: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/purchases/download',
      tags: ['Purchases'],
      summary: 'Download a list of purchases in pdf into a .zip file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    ),
  getAppsAppIdPurchasesStatistics: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/purchases/statistics',
      tags: ['Purchases'],
      summary: 'Obtain statistics about purchases',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getAppsAppIdPurchasesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/purchases/{id}',
      tags: ['Purchases'],
      summary: 'Get a purchase',
      description: 'Get an Purchase/Purchase object by Id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PurchaseSchema),
  postAppsAppIdPurchasesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/purchases/{id}',
      tags: ['Purchases'],
      summary: 'Update a purchase',
      description: 'Update a purchase by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        account_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        supplier_organization_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        supplier_name: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_tax: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        vat_detail: z.object({}).exactOptional(),
        billed_at: z.iso.date().exactOptional(),
        comment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        vat_repayment: z.enum(['payment', 'billing']).exactOptional(),
        payment_deadline_at: z.iso.date().nullable().exactOptional(),
        payment_account_number: z.string().nullable().exactOptional(),
        payment_routing_number: z.string().nullable().exactOptional(),
        payment_swift: z.string().nullable().exactOptional(),
        payment_iban: z.string().nullable().exactOptional(),
        purchase_lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                account_id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                amount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PurchaseSchema),
  deleteAppsAppIdPurchasesId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/purchases/{id}',
      tags: ['Purchases'],
      summary: 'Remove a purchase',
      description: 'Remove a purchase by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  postAppsAppIdPurchasesIdAttach: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/purchases/{id}/attach',
      tags: ['Purchases'],
      summary: 'Attach a file at a purchase',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file: z.file().exactOptional(),
      }),
    ),
  deleteAppsAppIdPurchasesIdAttach: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/purchases/{id}/attach',
      tags: ['Purchases'],
      summary: 'Detach a file at a purchase',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getAppsAppIdPurchasesIdOriginal: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/purchases/{id}/original',
      tags: ['Purchases'],
      summary: 'Download the purchase as pdf',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdPurchasesIdPreviewJpg: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/purchases/{id}/preview.jpg',
      tags: ['Purchases'],
      summary: 'Download purchase as jpeg',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdPurchasesIdTag: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/purchases/{id}/tag',
      tags: ['Purchases'],
      summary: 'Add a tag on a purchase',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tag: z.string().exactOptional(),
      }),
    ),
  deleteAppsAppIdPurchasesIdTag: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/purchases/{id}/tag',
      tags: ['Purchases'],
      summary: 'Delete a tag on a purchase',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tag: z.string().exactOptional(),
      }),
    ),
  getAppsAppIdPurchasesIdThumbnailJpg: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/purchases/{id}/thumbnail.jpg',
      tags: ['Purchases'],
      summary: 'Show purchase thumbnail as jpeg',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdPurchasesIdUpdatestatus: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/purchases/{id}/updatestatus',
      tags: ['Purchases'],
      summary: 'Update the status of an invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z.enum(['completed', 'paid']).exactOptional(),
      }),
    ),
  getAppsAppIdQuotes: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/quotes',
      tags: ['Quotes'],
      summary: 'List quotes',
      description: 'Get list of quotes',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(QuoteSchema)),
  postAppsAppIdQuotes: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes',
      tags: ['Quotes'],
      summary: 'Create a quote',
      description:
        'Create a new quote with an Organization or a Person. Relationship store notes, metadata and accounting settings parameters',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_infos: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                address2: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  })
                  .exactOptional(),
                details: z.string().nullable().exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Customer name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        third_account: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Third account name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        content: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SalesLineSchema),
          )
          .exactOptional(),
        columns: z
          .object({
            amount: z.string().exactOptional(),
            designation: z.string().exactOptional(),
            discount: z.string().exactOptional(),
            due: z.string().exactOptional(),
            info_total_quantity: z.string().exactOptional(),
            quantity: z.string().exactOptional(),
            quantity_name: z.string().exactOptional(),
            subtotal: z.string().exactOptional(),
            vat_percent: z.string().exactOptional(),
          })
          .exactOptional(),
        reference: z.string().exactOptional(),
        discount: z
          .object({
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            name: z.string().exactOptional(),
            percent: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().exactOptional(),
        bank_details_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().exactOptional(),
            exempted: z.stringbool().exactOptional(),
            reason: z.string().exactOptional(),
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        downpayment_request: z
          .object({
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Use downpayment request value for fix downpayment' })
              .exactOptional(),
            percent: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Use downpayment request in percent for variable downpayment' })
              .exactOptional(),
          })
          .exactOptional(),
        commercialvalidity_deadline: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        number_from_other_software: z.string().exactOptional(),
      }),
    )
    .output(QuoteSchema),
  postAppsAppIdQuotesBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/batch',
      tags: ['Quotes'],
      summary: 'Create or update many quotes',
      description: 'Create or update many quotes',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QuoteSchema),
        ),
      }),
    )
    .output(QuoteSchema),
  deleteAppsAppIdQuotesBatch: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/quotes/batch',
      tags: ['Quotes'],
      summary: 'Delete many quotes',
      description: 'Delete many quotes',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdQuotesDownload: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/quotes/download',
      tags: ['Quotes'],
      summary: 'Download a list of quotes in pdf into a .zip file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    ),
  postAppsAppIdQuotesFresh: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/fresh',
      tags: ['Quotes'],
      summary: 'Regenerate pdf and recalcul amounts of quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(z.object({})),
  postAppsAppIdQuotesInvoice: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/invoice',
      tags: ['Quotes'],
      summary: 'Create or update many quotes',
      description: 'Create or update many quotes',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(InvoiceSchema),
  getAppsAppIdQuotesNextnumber: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/quotes/nextnumber',
      tags: ['Quotes'],
      summary: 'Get the next quote number for preview',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        written_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  getAppsAppIdQuotesStatistics: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/quotes/statistics',
      tags: ['Quotes'],
      summary: 'Obtain statistics about quotes',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getAppsAppIdQuotesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/quotes/{id}',
      tags: ['Quotes'],
      summary: 'Get a quote',
      description: 'Get a Sales/Quote object by Id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(QuoteSchema),
  postAppsAppIdQuotesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}',
      tags: ['Quotes'],
      summary: 'Update a quote',
      description: 'Update a quote by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_infos: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                address2: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  })
                  .exactOptional(),
                details: z.string().nullable().exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Customer name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        third_account: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Third account name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        content: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SalesLineSchema),
          )
          .exactOptional(),
        columns: z
          .object({
            amount: z.string().exactOptional(),
            designation: z.string().exactOptional(),
            discount: z.string().exactOptional(),
            due: z.string().exactOptional(),
            info_total_quantity: z.string().exactOptional(),
            quantity: z.string().exactOptional(),
            quantity_name: z.string().exactOptional(),
            subtotal: z.string().exactOptional(),
            vat_percent: z.string().exactOptional(),
          })
          .exactOptional(),
        reference: z.string().exactOptional(),
        discount: z
          .object({
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            name: z.string().exactOptional(),
            percent: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().exactOptional(),
        bank_details_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().exactOptional(),
            exempted: z.stringbool().exactOptional(),
            reason: z.string().exactOptional(),
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        downpayment_request: z
          .object({
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Use downpayment request value for fix downpayment' })
              .exactOptional(),
            percent: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Use downpayment request in percent for variable downpayment' })
              .exactOptional(),
          })
          .exactOptional(),
        commercialvalidity_deadline: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(QuoteSchema),
  deleteAppsAppIdQuotesId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/quotes/{id}',
      tags: ['Quotes'],
      summary: 'Remove a quote',
      description: 'Remove a quote by id : only for draft',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  postAppsAppIdQuotesIdAttach: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}/attach',
      tags: ['Quotes'],
      summary: 'Attach a file at a quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file: z.file().exactOptional(),
      }),
    ),
  deleteAppsAppIdQuotesIdAttach: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/quotes/{id}/attach',
      tags: ['Quotes'],
      summary: 'Detach a file at a quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postAppsAppIdQuotesIdDownpayment: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}/downpayment',
      tags: ['Quotes'],
      summary: 'Transform the quote in a downpayment invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        percent: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InvoiceSchema),
  postAppsAppIdQuotesIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}/duplicate',
      tags: ['Quotes'],
      summary: 'Duplicate a quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(QuoteSchema),
  postAppsAppIdQuotesIdFinalize: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}/finalize',
      tags: ['Quotes'],
      summary: 'Finalize a quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdQuotesIdInvoice: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}/invoice',
      tags: ['Quotes'],
      summary: 'Transform the quote in invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InvoiceSchema),
  getAppsAppIdQuotesIdPdf: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/quotes/{id}/pdf',
      tags: ['Quotes'],
      summary: 'Download the quote as pdf',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    ),
  getAppsAppIdQuotesIdPreviewJpg: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/quotes/{id}/preview.jpg',
      tags: ['Quotes'],
      summary: 'Download quote as jpeg',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    ),
  postAppsAppIdQuotesIdSituationInvoice: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}/situation_invoice',
      tags: ['Quotes'],
      summary: 'Transform the quote into a situation invoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        progress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InvoiceSchema),
  postAppsAppIdQuotesIdTag: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}/tag',
      tags: ['Quotes'],
      summary: 'Add a tag on an quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tag: z.string().exactOptional(),
      }),
    ),
  deleteAppsAppIdQuotesIdTag: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/quotes/{id}/tag',
      tags: ['Quotes'],
      summary: 'Delete a tag on a quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tag: z.string().exactOptional(),
      }),
    ),
  postAppsAppIdQuotesIdUpdatestatus: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/quotes/{id}/updatestatus',
      tags: ['Quotes'],
      summary: 'Update the status of a quote',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z
          .enum(['waiting', 'goodforagreement', 'refused', 'transformed', 'deleted'])
          .exactOptional(),
      }),
    ),
  getAppsAppIdQuotesIdYousignPreviewJpg: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/quotes/{id}/yousign/preview.jpg',
      tags: ['Quotes'],
      summary: 'Download quote as jpeg',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    ),
  postAppsAppIdReconcile: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/reconcile',
      tags: ['Payments'],
      summary: 'Reconcile a transaction or a document',
      description: 'Create a new payments and categorizations by one-to-many',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        replace_all: z.stringbool().default(false).exactOptional(),
        type: z.enum(['transaction', 'sales', 'purchase']),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        movements: z
          .object({
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Payment amount in cents' })
              .exactOptional(),
            id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'Object id -- create object when null (usefull for cashdesk or waiting entries)',
              })
              .exactOptional(),
            type: z
              .enum([
                'account',
                'purchase',
                'sales',
                'bank_entry',
                'cashdesk_entry',
                'waiting_entry',
              ])
              .exactOptional(),
          })
          .meta({
            description:
              'List of objects to reconcile with the parent object. The parent object and the children must be different, a transaction cannot be reconciled with another transaction. In this type of case, for example where a transaction was immediately refunded without going through an invoice, the transactions must be categorized in the same account',
          }),
        paid_at: z.iso.datetime({ offset: true }).exactOptional(),
        rule: z
          .object({
            conditions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: '[property, comparator, value]' }),
                ),
              )
              .meta({ description: '[ [property, comparator, value], ... ]' })
              .exactOptional(),
            on_event: z
              .string()
              .meta({
                description: 'Event like model.event, event in [saved, created, updated, deleted]',
                examples: ['transaction.created'],
              })
              .exactOptional(),
            parameter: z
              .string()
              .meta({ examples: ['account'] })
              .exactOptional(),
            value: z
              .string()
              .meta({ examples: ['64'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PaymentSchema),
  deleteAppsAppIdReconcile: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/reconcile',
      tags: ['Payments'],
      summary: 'Remove payments by an object',
      description: 'Remove all payments of a parent object',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.enum(['transaction', 'sales', 'purchase']),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  postAppsAppIdReconcileBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/reconcile/batch',
      tags: ['Payments'],
      summary: 'Reconcile several transactions',
      description: 'Create new payments and categorizations by one-to-many',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReconciliationSchema),
        ),
      }),
    )
    .output(QuoteSchema),
  getAppsAppIdRecurringinvoices: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/recurringinvoices',
      tags: ['hidden'],
      summary: 'List RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RecurringInvoiceSchema)),
  postAppsAppIdRecurringinvoices: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/recurringinvoices',
      tags: ['hidden'],
      summary: 'Create a RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_infos: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                address2: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  })
                  .exactOptional(),
                details: z.string().nullable().exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Customer name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        content: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SalesLineSchema),
              )
              .nullable(),
          )
          .exactOptional(),
        columns: z
          .object({
            amount: z.string().exactOptional(),
            designation: z.string().exactOptional(),
            discount: z.string().exactOptional(),
            due: z.string().exactOptional(),
            info_total_quantity: z.string().exactOptional(),
            quantity: z.string().exactOptional(),
            quantity_name: z.string().exactOptional(),
            subtotal: z.string().exactOptional(),
            vat_percent: z.string().exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().nullable().exactOptional(),
        bank_details_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().nullable().exactOptional(),
            exempted: z.stringbool().exactOptional(),
            reason: z.string().nullable().exactOptional(),
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        payment_period: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30)
          .exactOptional(),
        next_invoice_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        frequency_count: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        frequency_duration: z.enum(['day', 'week', 'month', 'trimester', 'semester', 'year']),
        discount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        discount_mode: z.literal('percent').nullable().exactOptional(),
        discount_start_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        discount_end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        details: z.string().nullable().exactOptional(),
        orders_plan: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    end_at: z.iso.datetime({ offset: true }).exactOptional(),
                    model: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(RecurringInvoiceSchema),
  postAppsAppIdRecurringinvoicesBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/recurringinvoices/batch',
      tags: ['hidden'],
      summary: 'Create or update many RecurringInvoice',
      description: 'Create or update many RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RecurringInvoiceSchema),
        ),
      }),
    )
    .output(RecurringInvoiceSchema),
  deleteAppsAppIdRecurringinvoicesBatch: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/recurringinvoices/batch',
      tags: ['hidden'],
      summary: 'Delete many RecurringInvoice',
      description: 'Delete many RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getAppsAppIdRecurringinvoicesPeriods: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/recurringinvoices/periods',
      tags: ['hidden'],
      summary: 'Get json of periods_formats for a date.',
      description:
        'Get json of periods_formats for a date. If request parameter date is null, returns periods_formats for today.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(z.array(z.any())),
  getAppsAppIdRecurringinvoicesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/recurringinvoices/{id}',
      tags: ['hidden'],
      summary: 'Get a RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RecurringInvoiceSchema),
  postAppsAppIdRecurringinvoicesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/recurringinvoices/{id}',
      tags: ['hidden'],
      summary: 'Update a RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_infos: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                address2: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  })
                  .exactOptional(),
                details: z.string().nullable().exactOptional(),
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                location: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Customer name obtained from customer object or set manually',
                  })
                  .exactOptional(),
                type: z.enum(['organization', 'person']).exactOptional(),
              })
              .nullable(),
          )
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        content: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SalesLineSchema),
              )
              .nullable(),
          )
          .exactOptional(),
        columns: z
          .object({
            amount: z.string().exactOptional(),
            designation: z.string().exactOptional(),
            discount: z.string().exactOptional(),
            due: z.string().exactOptional(),
            info_total_quantity: z.string().exactOptional(),
            quantity: z.string().exactOptional(),
            quantity_name: z.string().exactOptional(),
            subtotal: z.string().exactOptional(),
            vat_percent: z.string().exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().nullable().exactOptional(),
        bank_details_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().nullable().exactOptional(),
            exempted: z.stringbool().exactOptional(),
            reason: z.string().nullable().exactOptional(),
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
        payment_period: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30)
          .exactOptional(),
        next_invoice_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        frequency_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        frequency_duration: z
          .enum(['day', 'week', 'month', 'trimester', 'semester', 'year'])
          .exactOptional(),
        discount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        discount_mode: z.literal('percent').nullable().exactOptional(),
        discount_start_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        discount_end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        details: z.string().nullable().exactOptional(),
        orders_plan: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    end_at: z.iso.datetime({ offset: true }).exactOptional(),
                    model: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(RecurringInvoiceSchema),
  deleteAppsAppIdRecurringinvoicesId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/recurringinvoices/{id}',
      tags: ['hidden'],
      summary: 'Remove a RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdRecurringinvoicesIdPlan: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/recurringinvoices/{id}/plan',
      tags: ['hidden'],
      summary: 'Preview next invoices generations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        until: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(InvoiceSchema)),
  getAppsAppIdRelationships: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/relationships',
      tags: ['Relationships'],
      summary: 'List relationships',
      description: 'List all relationships',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RelationshipSchema)),
  getAppsAppIdRelationshipsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/relationships/{id}',
      tags: ['Relationships'],
      summary: 'Get a relationship',
      description: 'Get a relationship by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RelationshipSchema),
  postAppsAppIdRelationshipsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/relationships/{id}',
      tags: ['Relationships'],
      summary: 'Update a relationship',
      description: 'Update a relationship by id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        is_customer: z.stringbool().exactOptional(),
        is_supplier: z.stringbool().exactOptional(),
        is_prospect: z.stringbool().exactOptional(),
        importance_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        balance_initial_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_notifying: z.stringbool().exactOptional(),
        note: z.string().exactOptional(),
        reference: z.string().nullable().exactOptional(),
        tags: z.string().nullable().exactOptional(),
        discount: z.string().nullable().exactOptional(),
        details: z.string().nullable().exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(RelationshipSchema),
  postAppsAppIdRelationshipsIdAttach: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/relationships/{id}/attach',
      tags: ['Relationships'],
      summary: 'Attach a file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file: z.file().exactOptional(),
      }),
    ),
  deleteAppsAppIdRelationshipsIdAttach: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/relationships/{id}/attach',
      tags: ['Relationships'],
      summary: 'Detach a file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postAppsAppIdReset: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/reset',
      tags: ['hidden'],
      summary: 'Reset all data',
      description: 'Reset everything',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdRules: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/rules/',
      tags: ['hidden'],
      summary: 'List rules',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RuleSchema)),
  postAppsAppIdRules: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/rules/',
      tags: ['hidden'],
      summary: 'Create a rule',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conditions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: '[property, comparator, value]' }),
            ),
          )
          .meta({ description: '[ [property, comparator, value], ... ]' })
          .exactOptional(),
        on_event: z
          .string()
          .meta({ examples: ['transaction.created'] })
          .exactOptional(),
        parameter: z
          .string()
          .meta({ examples: ['account'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ examples: ['64'] })
          .exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(RuleSchema),
  postAppsAppIdRulesExecuteOn: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/rules/execute_on',
      tags: ['hidden'],
      summary: 'Execute all rules',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        model: z
          .string()
          .meta({ examples: ['transaction'] })
          .exactOptional(),
      }),
    )
    .output(RuleSchema),
  getAppsAppIdRulesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/rules/{id}',
      tags: ['hidden'],
      summary: 'Get a rule',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RuleSchema),
  postAppsAppIdRulesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/rules/{id}',
      tags: ['hidden'],
      summary: 'Update a rule',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conditions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: '[property, comparator, value]' }),
            ),
          )
          .meta({ description: '[ [property, comparator, value], ... ]' })
          .exactOptional(),
        on_event: z
          .string()
          .meta({ examples: ['transaction.creating'] })
          .exactOptional(),
        parameter: z
          .string()
          .meta({ examples: ['account'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ examples: ['64'] })
          .exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(RuleSchema),
  deleteAppsAppIdRulesId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/rules/{id}',
      tags: ['hidden'],
      summary: 'Remove a rule',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdSalesdocumentmodels: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/salesdocumentmodels',
      tags: ['hidden'],
      summary: 'List sales documents models',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SalesDocumentModelSchema)),
  postAppsAppIdSalesdocumentmodels: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/salesdocumentmodels',
      tags: ['hidden'],
      summary: 'Create a sales document model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        content: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SalesLineSchema),
          )
          .exactOptional(),
        columns: z
          .object({
            amount: z.string().exactOptional(),
            designation: z.string().exactOptional(),
            discount: z.string().exactOptional(),
            due: z.string().exactOptional(),
            info_total_quantity: z.string().exactOptional(),
            quantity: z.string().exactOptional(),
            quantity_name: z.string().exactOptional(),
            subtotal: z.string().exactOptional(),
            vat_percent: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(SalesDocumentModelSchema),
  getAppsAppIdSalesdocumentmodelsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/salesdocumentmodels/{id}',
      tags: ['hidden'],
      summary: 'Get a sales document model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SalesDocumentModelSchema),
  postAppsAppIdSalesdocumentmodelsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/salesdocumentmodels/{id}',
      tags: ['hidden'],
      summary: 'Update a sales document model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        content: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SalesLineSchema),
          )
          .exactOptional(),
        columns: z
          .object({
            amount: z.string().exactOptional(),
            designation: z.string().exactOptional(),
            discount: z.string().exactOptional(),
            due: z.string().exactOptional(),
            info_total_quantity: z.string().exactOptional(),
            quantity: z.string().exactOptional(),
            quantity_name: z.string().exactOptional(),
            subtotal: z.string().exactOptional(),
            vat_percent: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(SalesDocumentModelSchema),
  deleteAppsAppIdSalesdocumentmodelsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/salesdocumentmodels/{id}',
      tags: ['hidden'],
      summary: 'Remove a sales document model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdSepamandates: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/sepamandates/',
      tags: ['Payments'],
      summary: 'List SEPAMandate',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SEPAMandateSchema)),
  postAppsAppIdSepamandates: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/',
      tags: ['Payments'],
      summary: 'Create a SEPAMandate',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        customer_organization_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        customer_person_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        old_mandate_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mandate_id: z.string(),
        signed_at: z.iso.datetime({ offset: true }),
        electronic_signature: z.string().exactOptional(),
        customer_name: z.string().exactOptional(),
        iban: z.string(),
        bic: z.string(),
        is_first: z.stringbool().exactOptional(),
      }),
    )
    .output(SEPAMandateSchema),
  getAppsAppIdSepamandatesCredittransfer: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/sepamandates/credittransfer',
      tags: ['Payments'],
      summary: 'Preview sepa credit transfer file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(z.object({})),
  postAppsAppIdSepamandatesCredittransfer: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/credittransfer',
      tags: ['Payments'],
      summary: 'Preview sepa credit transfer file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
        amounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        debtor_name: z.string().exactOptional(),
        debtor_iban: z.string().exactOptional(),
        debtor_bic: z.string().exactOptional(),
        btchBookg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getAppsAppIdSepamandatesDirectdebit: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/sepamandates/directdebit',
      tags: ['Payments'],
      summary: 'Preview sepa direct debit file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        invoices_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(z.object({})),
  postAppsAppIdSepamandatesDirectdebit: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/directdebit',
      tags: ['Payments'],
      summary: 'Download sepa direct debit file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        invoices_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
        amounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        creditor_name: z.string().exactOptional(),
        creditor_iban: z.string().exactOptional(),
        creditor_bic: z.string().exactOptional(),
        creditor_ics: z.string().exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  getAppsAppIdSepamandatesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/sepamandates/{id}',
      tags: ['Payments'],
      summary: 'Get a SEPAMandate',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SEPAMandateSchema),
  postAppsAppIdSepamandatesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/{id}',
      tags: ['Payments'],
      summary: 'Update a SEPAMandate',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        customer_organization_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        customer_person_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        old_mandate_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mandate_id: z.string().exactOptional(),
        signed_at: z.iso.datetime({ offset: true }).exactOptional(),
        electronic_signature: z.string().exactOptional(),
        customer_name: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        bic: z.string().exactOptional(),
        is_first: z.stringbool().exactOptional(),
      }),
    )
    .output(SEPAMandateSchema),
  deleteAppsAppIdSepamandatesId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/sepamandates/{id}',
      tags: ['Payments'],
      summary: 'Remove a SEPAMandate',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdServicesStripeWebhook: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/services/stripe/webhook',
      tags: ['hidden'],
      summary: 'Ping Stripe webhook endpoint',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdServicesStripeWebhook: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/services/stripe/webhook',
      tags: ['hidden'],
      summary: 'Webhook for Stripe',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdServicesYousignWebhook: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/services/yousign/webhook',
      tags: ['hidden'],
      summary: 'Webhook for Yousign',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdSettings: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/settings',
      tags: ['Applications'],
      summary: 'Get app config',
      description: 'Get a configuration variable by key',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  postAppsAppIdSettings: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/settings',
      tags: ['Applications'],
      summary: 'Update app config',
      description: 'General settings of an app. Can be modified in app',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        settings: z
          .record(z.string(), z.string())
          .meta({
            examples: [
              {
                'accounting.export.journals.VE': 'VE',
                'accounting.template.color-primary': '#003B51',
              },
            ],
          })
          .exactOptional(),
        key: z.string().exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  postAppsAppIdSignature: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/signature',
      tags: ['Signature'],
      summary: 'Create a signature',
      description: 'Create a new signature',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        documentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        email: z.string(),
        firstname: z.string(),
        lastname: z.string(),
        phone: z.string(),
      }),
    ),
  getAppsAppIdStatisticsChartsType: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/statistics/charts/{type}',
      tags: ['Statistics'],
      summary: 'Obtain statistics about sales',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        period: z
          .enum(['hourly', 'daily', 'weekly', 'monthly', 'quarterly', 'yearly'])
          .exactOptional(),
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        object: z
          .enum(['invoice', 'quote', 'purchase', 'transaction', 'payment', 'relationship'])
          .exactOptional(),
        object_property: z.string().exactOptional(),
        calcul: z.enum(['sum', 'avg', 'count']).exactOptional(),
        methods: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: '[object_property, calcul]' }),
            ),
          )
          .exactOptional(),
        object_date_property: z.string().exactOptional(),
        group_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        group_by_object_name: z.string().exactOptional(),
        exclude_keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z.object({}).exactOptional(),
        show_details: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getAppsAppIdStatisticsTimetablePurchases: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/statistics/timetable/purchases',
      tags: ['Statistics'],
      summary: 'Obtain statistics about timetable purchases',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        detailed: z.stringbool().default(false).exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
                }),
            ),
          )
          .meta({ description: 'Array of intervals in days count' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          balance: z.int().exactOptional(),
          count: z.int().exactOptional(),
          data: z.array(PurchaseSchema).exactOptional(),
          interval: z.array(z.iso.datetime({ offset: true })).exactOptional(),
        }),
      ),
    ),
  getAppsAppIdStatisticsTimetableSales: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/statistics/timetable/sales',
      tags: ['Statistics'],
      summary: 'Obtain statistics about sales',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        detailed: z.stringbool().default(false).exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
                }),
            ),
          )
          .meta({ description: 'Array of intervals in days count' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          balance: z.int().exactOptional(),
          count: z.int().exactOptional(),
          data: z.array(InvoiceSchema).exactOptional(),
          interval: z.array(z.iso.datetime({ offset: true })).exactOptional(),
        }),
      ),
    ),
  getAppsAppIdStatisticsVat: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/statistics/vat',
      tags: ['Statistics'],
      summary: 'Obtain statistics about vat',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        detailed: z.stringbool().default(false).exactOptional(),
        start_at: z.iso.datetime({ offset: true }).default('now').exactOptional(),
        period: z.enum(['monthly', 'quarterly', 'half-yearly', 'yearly']).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.object({})),
  postAppsAppIdSubscriptionAnchordate: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/anchordate',
      tags: ['hidden'],
      summary: 'Update anchor date',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdSubscriptionCheckoutAddSource: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/subscription/checkout_add_source',
      tags: ['hidden'],
      summary: 'Get payment link to Stripe Checkout',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdSubscriptionCoupon: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/coupon',
      tags: ['hidden'],
      summary: 'Add coupon',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        code: z.string(),
      }),
    ),
  postAppsAppIdSubscriptionExtendTrial: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/extend_trial',
      tags: ['hidden'],
      summary: 'Extend trial period',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdSubscriptionExtraStripePlan: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/extra/{stripe_plan}',
      tags: ['hidden'],
      summary: 'Enable plan',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stripe_plan: z.string(),
      }),
    ),
  postAppsAppIdSubscriptionPayAll: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/pay_all',
      tags: ['hidden'],
      summary: 'Pay all due invoices',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdSubscriptionPlan: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/subscription/plan',
      tags: ['hidden'],
      summary: 'Get current plan',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        extras: z.array(z.string()).exactOptional(),
        plans: z.array(z.string()).exactOptional(),
      }),
    ),
  deleteAppsAppIdSubscriptionPlan: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/subscription/plan',
      tags: ['hidden'],
      summary: 'End current plan',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdSubscriptionPlans: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/subscription/plans',
      tags: ['hidden'],
      summary: 'Get plans',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        extras: z.array(z.string()).exactOptional(),
        plans: z.array(z.string()).exactOptional(),
      }),
    ),
  getAppsAppIdSubscriptionPlansStripePlan: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/subscription/plans/{stripe_plan}',
      tags: ['hidden'],
      summary: 'Simulate a plan',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stripe_plan: z.string(),
        stripe_coupon: z.string().nullable().exactOptional(),
      }),
    ),
  postAppsAppIdSubscriptionPlansStripePlan: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/plans/{stripe_plan}',
      tags: ['hidden'],
      summary: 'Change plan',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stripe_plan: z.string(),
        stripe_source: z.string().nullable().exactOptional(),
        stripe_coupon: z.string().nullable().exactOptional(),
      }),
    ),
  getAppsAppIdSubscriptionPlansStripePlanCheckout: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/subscription/plans/{stripe_plan}/checkout',
      tags: ['hidden'],
      summary: 'Get payment link to Stripe Checkout',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stripe_plan: z.string(),
        stripe_coupon: z.string().nullable().exactOptional(),
      }),
    ),
  postAppsAppIdSubscriptionSource: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/source',
      tags: ['hidden'],
      summary: 'Add creditcard or sepadebit',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stripe_source: z.string(),
      }),
    ),
  deleteAppsAppIdSubscriptionSource: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/subscription/source',
      tags: ['hidden'],
      summary: 'Remove creditcard or sepadebit',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stripe_source: z.string(),
      }),
    ),
  postAppsAppIdSubscriptionSourceDefault: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/source/default',
      tags: ['hidden'],
      summary: 'Change default source',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stripe_source: z.string(),
      }),
    ),
  getAppsAppIdTags: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/tags',
      tags: ['Statistics'],
      summary: 'Get all existants tags',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        object: z.enum(['invoice', 'quote', 'purchase', 'product']).exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getAppsAppIdTemplates: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/templates',
      tags: ['hidden'],
      summary: 'Get templates',
      description: 'Get all templates',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdTemplates: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/templates',
      tags: ['hidden'],
      summary: 'Create a template',
      description: 'Create a template',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdTemplatesBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/templates/batch',
      tags: ['hidden'],
      summary: 'Create multiple templates',
      description: 'Create multiple templates',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        ),
      }),
    ),
  getAppsAppIdTemplatesDefault: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/templates/default',
      tags: ['hidden'],
      summary: 'Get default template',
      description: 'Get the default template',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdTemplatesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/templates/{id}',
      tags: ['hidden'],
      summary: 'Get a template',
      description: 'Get a template',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.string(),
      }),
    ),
  postAppsAppIdTemplatesId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/templates/{id}',
      tags: ['hidden'],
      summary: 'Update a template',
      description: 'Update a template',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.string(),
      }),
    ),
  getAppsAppIdTransactions: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/transactions/',
      tags: ['Transactions'],
      summary: 'List Transaction',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                comparator: z
                  .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                  .exactOptional(),
                name: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                direction: z.enum(['asc', 'desc']).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema)),
  postAppsAppIdTransactions: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/transactions/',
      tags: ['Transactions'],
      summary: 'Create a Transaction',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_organization_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        contact_person_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        account_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cashflow_source_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_name: z.string().exactOptional(),
        amount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        method: z
          .enum(['check', 'transfer', 'cash', 'creditcard', 'automatic_debit', 'creditnote'])
          .exactOptional(),
        received_at: z.iso.datetime({ offset: true }),
        label: z.string().exactOptional(),
        details: z.string().exactOptional(),
      }),
    )
    .output(TransactionSchema),
  postAppsAppIdTransactionsBatch: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/transactions/batch',
      tags: ['Transactions'],
      summary: 'Create multiple transactions',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        data: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TransactionSchema),
        ),
      }),
    )
    .output(TransactionSchema),
  getAppsAppIdTransactionsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Get a Transaction',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(TransactionSchema),
  postAppsAppIdTransactionsId: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Update a Transaction',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact_organization_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        contact_person_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        account_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cashflow_source_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        contact_name: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        method: z
          .enum(['check', 'transfer', 'cash', 'creditcard', 'automatic_debit', 'creditnote'])
          .exactOptional(),
        received_at: z.iso.datetime({ offset: true }).exactOptional(),
        label: z.string().exactOptional(),
        details: z.string().exactOptional(),
      }),
    )
    .output(TransactionSchema),
  deleteAppsAppIdTransactionsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Remove a Transaction',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postAppsAppIdTransactionsIdAttach: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/transactions/{id}/attach',
      tags: ['Transactions'],
      summary: 'Attach a file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file: z.file().exactOptional(),
      }),
    ),
  deleteAppsAppIdTransactionsIdAttach: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/transactions/{id}/attach',
      tags: ['Transactions'],
      summary: 'Detach a file',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postAppsAppIdUrssafAuth: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/urssaf/auth',
      tags: ['Payments'],
      summary: 'Login URSSAF',
      successDescription: 'Successfully logged, credentials has been saved',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        client_id: z.string(),
        client_secret: z.string(),
      }),
    ),
  getAppsAppIdUrssafPayment: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/urssaf/payment',
      tags: ['Payments'],
      summary: 'Get status of a payment',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        invoices_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(z.object({})),
  postAppsAppIdUrssafPayment: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/urssaf/payment',
      tags: ['Payments'],
      summary: 'Send URSSAF request payment',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getAppsAppIdUrssafPreview: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/urssaf/preview',
      tags: ['Payments'],
      summary: 'Preview URSSAF request payment',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.enum(['invoice', 'quote', 'contact']),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(z.object({})),
  postAppsAppIdUrssafRegisterCustomer: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/urssaf/register_customer',
      tags: ['Payments'],
      summary: 'Register a person to URSSAF and create him a mandate',
      successDescription: 'Success',
    })
    .input(
      z.object({
        appId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postChangepassword: oc
    .route({
      method: 'POST',
      path: '/changepassword',
      tags: ['hidden'],
      summary: 'Change password',
      description: 'Change password by email forgotten_password_token',
      successDescription: 'Successful Operation',
    })
    .input(z.object({ forgotten_password_token: z.string(), password: z.string() })),
  postLogin: oc
    .route({
      method: 'POST',
      path: '/login',
      tags: ['Authentication'],
      summary: 'Login',
      description:
        'User login by email and password. Used only on Sinao API. CloudAccounting API needs a different API key',
      successDescription: 'Successful Operation',
    })
    .input(z.object({ email: z.email(), password: z.string() })),
  postLogout: oc.route({
    method: 'POST',
    path: '/logout',
    tags: ['hidden'],
    summary: 'Logout',
    description: 'Log the user out (Invalidate the token)',
    successDescription: 'Success',
  }),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Account'],
      summary: 'Get current user',
      description: 'Get current logged user, as `User` object',
      successDescription: 'Success',
    })
    .output(UserSchema),
  postMe: oc
    .route({
      method: 'POST',
      path: '/me',
      tags: ['Account'],
      summary: 'Update current user',
      description: 'Update current user informations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        civility: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        password: z.string().exactOptional(),
        email: z.email().exactOptional(),
        image: z.file().exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  getPing: oc.route({
    method: 'GET',
    path: '/ping',
    tags: ['hidden'],
    summary: 'Ping server',
    successDescription: 'Success',
  }),
  getRefresh: oc
    .route({
      method: 'GET',
      path: '/refresh',
      tags: ['Authentication'],
      summary: 'Refresh a token',
      description: 'Refresh token without relogin',
      successDescription: 'Success',
    })
    .output(JsonWebTokenSchema),
  postRegister: oc
    .route({
      method: 'POST',
      path: '/register',
      tags: ['hidden'],
      summary: 'Create an User',
      description:
        'Create a new `User` from the registration form. The user will be created without an application or access, there is nothing he can do without another step such as creating an application or inviting access',
      successDescription: 'Successful Operation',
    })
    .input(
      z.object({
        email: z.email(),
        password: z.string(),
        cgu: z.stringbool(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
  postSendpassword: oc
    .route({
      method: 'POST',
      path: '/sendpassword',
      tags: ['hidden'],
      summary: 'Password recover by email',
      description: 'Send a forgotten_password_token by email to recover password',
      successDescription: 'Successful Operation',
    })
    .input(z.object({ email: z.email() })),
  postServicesCollector: oc
    .route({
      method: 'POST',
      path: '/services/collector',
      tags: ['hidden'],
      summary: 'Push to purchase collector',
      successDescription: 'Success',
    })
    .input(z.object({ app_identifiant: z.string(), collector_key: z.string(), invoice: z.file() })),
  getServicesViesSiren: oc
    .route({
      method: 'GET',
      path: '/services/vies/{siren}',
      tags: ['hidden'],
      summary: 'Get VIES database informations from SIREN',
      successDescription: 'Success',
    })
    .input(z.object({ siren: z.string() })),
}

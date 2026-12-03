import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(AppSchema)),
  postApps: oc
    .route({
      method: 'POST',
      path: '/apps',
      tags: ['hidden'],
      summary: 'Create an app',
      description: 'Create a new `App` with their organization profile',
      successDescription: 'Success',
    })
    .input(v.object({ organization_name: v.pipe(v.string(), v.regex(/\/^.*[a-z]+.*$\/i/)) }))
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
    .input(v.object({ accessToken: v.string() }))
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
    .input(v.object({ accessToken: v.string() }))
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
      v.object({
        accessToken: v.string(),
        password: v.string(),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        cgu: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(PolicyProfileSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(AccessInvitationSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        email: v.string(),
        policy_profile_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        civility: v.optional(v.string()),
        password: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PolicyProfileSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        userId: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        userId: v.string(),
        policy_profile_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        userId: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(AccountCategorySchema)),
  postAppsAppIdAccountcategories: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accountcategories/',
      tags: ['AccountCategories'],
      summary: 'Create a category',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        type: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        type: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(AccountSchema)),
  getAppsAppIdAccounts: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/accounts/',
      tags: ['Accounts'],
      summary: 'List Account',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(AccountSchema)),
  postAppsAppIdAccounts: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accounts/',
      tags: ['Accounts'],
      summary: 'Create a Account',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        journalcode: v.optional(v.string()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        keywords: v.optional(v.string()),
        accounting_number: v.optional(v.string()),
        is_cashflow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_sales: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_purchase: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AccountSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        journalcode: v.optional(v.string()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        keywords: v.optional(v.string()),
        accounting_number: v.optional(v.string()),
        is_cashflow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_sales: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_purchase: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
  postAppsAppIdApikeys: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/apikeys',
      tags: ['Applications'],
      summary: 'Create new API key',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.string(),
        api_partner_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(AttachmentSchema)),
  postAppsAppIdAttachments: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/attachments',
      tags: ['Attachments'],
      summary: 'Attach a file on an object',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.picklist(['none', 'purchase', 'invoice', 'quote', 'transaction', 'relationship']),
        attachable_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        file: v.optional(v.file()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.string(),
        type: v.literal('sap'),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.string(),
        type: v.literal('sap'),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        random: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(BankDetailsSchema)),
  postAppsAppIdBankdetails: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/bankdetails',
      tags: ['BankDetails'],
      summary: 'Create a BankDetails',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        iban: v.optional(v.string()),
        bic: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        iban: v.optional(v.string()),
        bic: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.object({})),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        item_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.object({})),
  getAppsAppIdBanksConnect: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/connect',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to connect a bank with Sinao',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ url: v.pipe(v.string(), v.url()) }))),
  postAppsAppIdBanksSynchronize: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/banks/synchronize',
      tags: ['hidden'],
      summary: 'Triggers synchronization at Bankin then synchronizes transactions with Sinao',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_incremential: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ url: v.pipe(v.string(), v.url()) }))),
  getAppsAppIdBanksIdFunnelSync: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/{id}/funnel/sync',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to start manually a synchronization (SCA)',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ url: v.pipe(v.string(), v.url()) }))),
  getAppsAppIdBanksIdFunnelValidate: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/{id}/funnel/validate',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to validate a pro item (SCA)',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ url: v.pipe(v.string(), v.url()) }))),
  postAppsAppIdBanksIdSelectAccounts: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/banks/{id}/select_accounts',
      tags: ['hidden'],
      summary: 'Select accounts to synchronize',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        bank_account_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(CashflowSourceSchema)),
  postAppsAppIdCashflowsources: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/cashflowsources/',
      tags: ['Sources'],
      summary: 'Create a CashflowSource',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        identifiant: v.optional(v.string()),
        type: v.optional(v.picklist(['bank', 'cashdesk', 'waiting'])),
        balance_amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        account_type: v.optional(
          v.picklist([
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
          ]),
        ),
        parent_cashflow_source_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        identifiant: v.optional(v.string()),
        type: v.optional(v.picklist(['bank', 'cashdesk', 'waiting'])),
        balance_amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        account_type: v.optional(
          v.picklist([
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
          ]),
        ),
        parent_cashflow_source_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contacts: v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    type: v.picklist(['organization', 'person']),
                  }),
                ),
              ),
            ),
          ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        from: v.optional(v.pipe(v.string(), v.email())),
        messages: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  content: v.string(),
                  documents: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          type: v.picklist(['invoice', 'quote', 'attachment']),
                        }),
                      ),
                    ),
                  ),
                  recipients: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.email())),
                  ),
                  recipients_bcc: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.email())),
                  ),
                  recipients_cc: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.email())),
                  ),
                  title: v.string(),
                }),
              ),
            ),
          ),
        ),
        need_copy_bcc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        from: v.optional(v.pipe(v.string(), v.email())),
        recipients: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.email())),
        ),
        recipients_cc: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email())),
          ),
        ),
        recipients_bcc: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email())),
          ),
        ),
        title: v.optional(v.string()),
        body: v.optional(v.string()),
        documents: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                type: v.picklist(['invoice', 'quote', 'attachment']),
              }),
            ),
          ),
        ),
        need_copy_bcc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        phones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        emails: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        nic: v.optional(v.nullable(v.pipe(v.string(), v.regex(/\/^[0-9]{5}$\/i/)))),
        place: v.optional(
          v.partial(
            v.object({
              administrative_area_level1: v.string(),
              administrative_area_level2: v.string(),
              administrative_area_level3: v.string(),
              country: v.string(),
              countryiso2: v.string(),
              formatted_address: v.pipe(
                v.string(),
                v.description('Address formatted for intelligent analysis by google maps'),
              ),
              latitude: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              locality: v.string(),
              longitude: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              postal_code: v.string(),
              route: v.string(),
              route2: v.string(),
              street_number: v.string(),
              sublocality: v.string(),
            }),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(ExportEntitySchema)),
  postAppsAppIdExports: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/exports',
      tags: ['Exports'],
      summary: 'Create a ExportEntity',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ uuid: v.string() }))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        login: v.string(),
        password: v.string(),
        base: v.pipe(v.string(), v.regex(/\/^3[A-Z]{3,}$\/i/)),
        cnx: v.string(),
      }),
    )
    .output(v.partial(v.object({ uuid: v.string() }))),
  getAppsAppIdExportsDownload: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports/download',
      tags: ['Exports'],
      summary: 'Download the export entity as zip',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.picklist(['universal', 'quadra', 'fiducial', 'acd'])),
        export_entities_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_last: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportEntitySchema)),
  getAppsAppIdExportsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports/{id}',
      tags: ['Exports'],
      summary: 'Get a ExportEntity',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(InvoiceSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_infos: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  address2: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address subline obtained from customer object or set manually',
                    ),
                  ),
                  details: v.nullable(v.string()),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('Customer name obtained from customer object or set manually'),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        third_account: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account name obtained from customer object or set manually',
                    ),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        content: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SalesLineSchema),
          ),
        ),
        columns: v.optional(
          v.partial(
            v.object({
              amount: v.string(),
              designation: v.string(),
              discount: v.string(),
              due: v.string(),
              info_total_quantity: v.string(),
              quantity: v.string(),
              quantity_name: v.string(),
              subtotal: v.string(),
              vat_percent: v.string(),
            }),
          ),
        ),
        reference: v.optional(v.nullable(v.string())),
        discount: v.optional(
          v.partial(
            v.object({
              amount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              name: v.string(),
              percent: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.nullable(v.string())),
        bank_details_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.nullable(v.string()),
              exempted: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('specify if exempted or not'),
              ),
              reason: v.pipe(
                v.nullable(v.string()),
                v.description('example : micro for microentrepreneur'),
              ),
            }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        downpayments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
          ),
        ),
        downpayment_cash: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        avoid_of: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        delivered_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        payment_period: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        payment_methods: v.optional(v.optional(v.string(), 'virement bancaire, chèque')),
        number_from_other_software: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InvoiceSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
  getAppsAppIdInvoicesNextnumber: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices/nextnumber',
      tags: ['Invoices'],
      summary: 'Get the next invoice number for preview',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        written_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_infos: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  address2: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address subline obtained from customer object or set manually',
                    ),
                  ),
                  details: v.nullable(v.string()),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('Customer name obtained from customer object or set manually'),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        third_account: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account name obtained from customer object or set manually',
                    ),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        content: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SalesLineSchema),
          ),
        ),
        columns: v.optional(
          v.partial(
            v.object({
              amount: v.string(),
              designation: v.string(),
              discount: v.string(),
              due: v.string(),
              info_total_quantity: v.string(),
              quantity: v.string(),
              quantity_name: v.string(),
              subtotal: v.string(),
              vat_percent: v.string(),
            }),
          ),
        ),
        reference: v.optional(v.nullable(v.string())),
        discount: v.optional(
          v.partial(
            v.object({
              amount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              name: v.string(),
              percent: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.nullable(v.string())),
        bank_details_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.nullable(v.string()),
              exempted: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('specify if exempted or not'),
              ),
              reason: v.pipe(
                v.nullable(v.string()),
                v.description('example : micro for microentrepreneur'),
              ),
            }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        downpayments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
          ),
        ),
        downpayment_cash: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        avoid_of: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        delivered_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        payment_period: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        payment_methods: v.optional(v.optional(v.string(), 'virement bancaire, chèque')),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file: v.optional(v.file()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        force_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        template: v.optional(v.nullable(v.string())),
        disable_cache: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        ),
        base64: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        tag: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        tag: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(v.picklist(['draft', 'final', 'paid'])),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(SinaoOrganizationSchema)),
  postAppsAppIdOrganization: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/organization',
      tags: ['Organization profile'],
      summary: 'Update organization profile for current app',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.pipe(v.string(), v.regex(/\/^.*[a-z]+.*$\/i/))),
        billing_name: v.optional(v.string()),
        logo: v.optional(v.union([v.string(), v.pipe(v.string(), v.url())])),
        legal_form: v.optional(v.string()),
        country_iso2: v.optional(v.string()),
        founding_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        founding_location: v.optional(v.string()),
        dissolution_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        closeaccounting_period: v.optional(v.string()),
        national_id: v.optional(v.string()),
        trade_directory_registration: v.optional(v.string()),
        vat_id: v.optional(v.nullable(v.string())),
        code_naf: v.optional(v.nullable(v.pipe(v.string(), v.regex(/\/^[0-9]+[a-z]$\/i/)))),
        number_of_employees: v.optional(v.string()),
        industry: v.optional(v.string()),
        slogan: v.optional(v.string()),
        rcs: v.optional(v.string()),
        greffe: v.optional(v.string()),
        sap_number_registration: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/\/^SAP[0-9]{9}$\/i/))),
        ),
        sap_activities: v.optional(v.nullable(v.string())),
        sap_date_registration: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/\/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$\/i/))),
        ),
        capital: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(ContactOrganizationSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.pipe(v.string(), v.regex(/\/^.*[a-z0-9]+.*$\/i/)),
        billing_name: v.optional(v.string()),
        logo: v.optional(v.union([v.string(), v.pipe(v.string(), v.url())])),
        legal_form: v.optional(v.string()),
        country_iso2: v.optional(v.string()),
        founding_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        founding_location: v.optional(v.string()),
        dissolution_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        vat_system: v.optional(v.string()),
        closeaccounting_period: v.optional(v.string()),
        national_id: v.optional(v.string()),
        vat_id: v.optional(v.nullable(v.string())),
        code_naf: v.optional(v.nullable(v.pipe(v.string(), v.regex(/\/^[0-9]{4}[a-z]$\/i/)))),
        number_of_employees: v.optional(v.string()),
        slogan: v.optional(v.string()),
        rcs: v.optional(v.string()),
        greffe: v.optional(v.string()),
        capital: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ContactOrganizationSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.pipe(v.string(), v.regex(/\/^.*[a-z]+.*$\/i/))),
        billing_name: v.optional(v.string()),
        logo: v.optional(v.union([v.string(), v.pipe(v.string(), v.url())])),
        legal_form: v.optional(v.string()),
        country_iso2: v.optional(v.string()),
        founding_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        founding_location: v.optional(v.string()),
        dissolution_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        vat_system: v.optional(v.string()),
        closeaccounting_period: v.optional(v.string()),
        national_id: v.optional(v.string()),
        vat_id: v.optional(v.nullable(v.string())),
        code_naf: v.optional(v.nullable(v.pipe(v.string(), v.regex(/\/^[0-9]{4}[a-z]$\/i/)))),
        number_of_employees: v.optional(v.string()),
        slogan: v.optional(v.string()),
        rcs: v.optional(v.string()),
        greffe: v.optional(v.string()),
        capital: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(PaymentSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(ContactPersonSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        civility: v.optional(v.string()),
        lastname: v.string(),
        firstname: v.optional(v.string()),
        picture: v.optional(v.union([v.string(), v.pipe(v.string(), v.url())])),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ContactPersonSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        civility: v.optional(v.nullable(v.string())),
        lastname: v.optional(v.string()),
        firstname: v.optional(v.string()),
        picture: v.optional(v.union([v.string(), v.pipe(v.string(), v.url())])),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(ProductCategorySchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.string(),
        image: v.optional(v.union([v.file(), v.pipe(v.string(), v.url())])),
        parent_category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.string(),
        image: v.optional(v.union([v.file(), v.pipe(v.string(), v.url())])),
        parent_category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(ProductSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.string(),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        amount_accurately: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        vat_percent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        image: v.optional(v.union([v.file(), v.pipe(v.string(), v.url())])),
        lifetime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        description: v.optional(v.string()),
        type: v.optional(v.picklist(['product', 'service'])),
        quantity_name: v.optional(v.string()),
        reference: v.optional(v.string()),
        account_id: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        amount_accurately: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        vat_percent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        image: v.optional(v.union([v.file(), v.pipe(v.string(), v.url())])),
        lifetime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        description: v.optional(v.string()),
        type: v.optional(v.picklist(['product', 'service'])),
        quantity_name: v.optional(v.string()),
        reference: v.optional(v.string()),
        account_id: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file: v.optional(v.file()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(ProductStockSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        product_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        purchase_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        bar_code: v.optional(v.string()),
        location: v.optional(v.string()),
        entered_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        expired_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        cost_amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        use_duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        purchase_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        bar_code: v.optional(v.string()),
        location: v.optional(v.string()),
        entered_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        expired_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        cost_amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        use_duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        comment: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        quantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        current_return_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'now',
          ),
        ),
        use_duration: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        comment: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        future_return_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        comment: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['account', 'supplier', 'balance'])),
          ),
        ),
      }),
    )
    .output(v.array(PurchaseSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        invoice: v.optional(v.file()),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        supplier_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        title: v.optional(v.string()),
        supplier_name: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        amount_tax: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        currency: v.optional(v.string()),
        vat_detail: v.optional(v.object({})),
        billed_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        vat_repayment: v.optional(v.picklist(['payment', 'billing'])),
        payment_deadline_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        payment_account_number: v.optional(v.nullable(v.string())),
        payment_routing_number: v.optional(v.nullable(v.string())),
        payment_swift: v.optional(v.nullable(v.string())),
        payment_iban: v.optional(v.nullable(v.string())),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PurchaseSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        supplier_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        title: v.optional(v.string()),
        supplier_name: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        amount_tax: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        currency: v.optional(v.string()),
        vat_detail: v.optional(v.object({})),
        billed_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        vat_repayment: v.optional(v.picklist(['payment', 'billing'])),
        payment_deadline_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        payment_account_number: v.optional(v.nullable(v.string())),
        payment_routing_number: v.optional(v.nullable(v.string())),
        payment_swift: v.optional(v.nullable(v.string())),
        payment_iban: v.optional(v.nullable(v.string())),
        purchase_lines: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  account_id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  amount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                }),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file: v.optional(v.file()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        tag: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        tag: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(v.picklist(['completed', 'paid'])),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(QuoteSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_infos: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  address2: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address subline obtained from customer object or set manually',
                    ),
                  ),
                  details: v.nullable(v.string()),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('Customer name obtained from customer object or set manually'),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        third_account: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account name obtained from customer object or set manually',
                    ),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        title: v.optional(v.string()),
        content: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SalesLineSchema),
          ),
        ),
        columns: v.optional(
          v.partial(
            v.object({
              amount: v.string(),
              designation: v.string(),
              discount: v.string(),
              due: v.string(),
              info_total_quantity: v.string(),
              quantity: v.string(),
              quantity_name: v.string(),
              subtotal: v.string(),
              vat_percent: v.string(),
            }),
          ),
        ),
        reference: v.optional(v.string()),
        discount: v.optional(
          v.partial(
            v.object({
              amount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              name: v.string(),
              percent: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.string()),
        bank_details_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.string(),
              exempted: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              reason: v.string(),
            }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        downpayment_request: v.optional(
          v.partial(
            v.object({
              amount: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Use downpayment request value for fix downpayment'),
              ),
              percent: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Use downpayment request in percent for variable downpayment'),
              ),
            }),
          ),
        ),
        commercialvalidity_deadline: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        number_from_other_software: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QuoteSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        written_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_infos: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  address2: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address subline obtained from customer object or set manually',
                    ),
                  ),
                  details: v.nullable(v.string()),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('Customer name obtained from customer object or set manually'),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        third_account: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Third account name obtained from customer object or set manually',
                    ),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        title: v.optional(v.string()),
        content: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SalesLineSchema),
          ),
        ),
        columns: v.optional(
          v.partial(
            v.object({
              amount: v.string(),
              designation: v.string(),
              discount: v.string(),
              due: v.string(),
              info_total_quantity: v.string(),
              quantity: v.string(),
              quantity_name: v.string(),
              subtotal: v.string(),
              vat_percent: v.string(),
            }),
          ),
        ),
        reference: v.optional(v.string()),
        discount: v.optional(
          v.partial(
            v.object({
              amount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              name: v.string(),
              percent: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.string()),
        bank_details_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.string(),
              exempted: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              reason: v.string(),
            }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        downpayment_request: v.optional(
          v.partial(
            v.object({
              amount: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Use downpayment request value for fix downpayment'),
              ),
              percent: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Use downpayment request in percent for variable downpayment'),
              ),
            }),
          ),
        ),
        commercialvalidity_deadline: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file: v.optional(v.file()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        percent: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        progress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        tag: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        tag: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(
          v.picklist(['waiting', 'goodforagreement', 'refused', 'transformed', 'deleted']),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        replace_all: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        type: v.picklist(['transaction', 'sales', 'purchase']),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        movements: v.pipe(
          v.partial(
            v.object({
              amount: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Payment amount in cents'),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  'Object id -- create object when null (usefull for cashdesk or waiting entries)',
                ),
              ),
              type: v.picklist([
                'account',
                'purchase',
                'sales',
                'bank_entry',
                'cashdesk_entry',
                'waiting_entry',
              ]),
            }),
          ),
          v.description(
            'List of objects to reconcile with the parent object. The parent object and the children must be different, a transaction cannot be reconciled with another transaction. In this type of case, for example where a transaction was immediately refunded without going through an invoice, the transactions must be categorized in the same account',
          ),
        ),
        paid_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        rule: v.optional(
          v.partial(
            v.object({
              conditions: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      v.description('[property, comparator, value]'),
                    ),
                  ),
                ),
                v.description('[ [property, comparator, value], ... ]'),
              ),
              on_event: v.pipe(
                v.string(),
                v.description(
                  'Event like model.event, event in [saved, created, updated, deleted]',
                ),
                v.metadata({ examples: ['transaction.created'] }),
              ),
              parameter: v.pipe(v.string(), v.metadata({ examples: ['account'] })),
              value: v.pipe(v.string(), v.metadata({ examples: ['64'] })),
            }),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.picklist(['transaction', 'sales', 'purchase']),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReconciliationSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(RecurringInvoiceSchema)),
  postAppsAppIdRecurringinvoices: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/recurringinvoices',
      tags: ['hidden'],
      summary: 'Create a RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_infos: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  address2: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address subline obtained from customer object or set manually',
                    ),
                  ),
                  details: v.nullable(v.string()),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('Customer name obtained from customer object or set manually'),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        content: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(SalesLineSchema),
              ),
            ),
          ),
        ),
        columns: v.optional(
          v.partial(
            v.object({
              amount: v.string(),
              designation: v.string(),
              discount: v.string(),
              due: v.string(),
              info_total_quantity: v.string(),
              quantity: v.string(),
              quantity_name: v.string(),
              subtotal: v.string(),
              vat_percent: v.string(),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.nullable(v.string())),
        bank_details_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.nullable(v.string()),
              exempted: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              reason: v.nullable(v.string()),
            }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        payment_period: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        next_invoice_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        end_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        frequency_count: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        frequency_duration: v.picklist(['day', 'week', 'month', 'trimester', 'semester', 'year']),
        discount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        discount_mode: v.optional(v.nullable(v.literal('percent'))),
        discount_start_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        discount_end_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        details: v.optional(v.nullable(v.string())),
        orders_plan: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      end_at: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      model: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    }),
                  ),
                ),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RecurringInvoiceSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        date: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.array(v.any())),
  getAppsAppIdRecurringinvoicesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/recurringinvoices/{id}',
      tags: ['hidden'],
      summary: 'Get a RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_infos: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                    ),
                  ),
                  address2: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address subline obtained from customer object or set manually',
                    ),
                  ),
                  details: v.nullable(v.string()),
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  location: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('Customer name obtained from customer object or set manually'),
                  ),
                  type: v.picklist(['organization', 'person']),
                }),
              ),
            ),
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        content: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(SalesLineSchema),
              ),
            ),
          ),
        ),
        columns: v.optional(
          v.partial(
            v.object({
              amount: v.string(),
              designation: v.string(),
              discount: v.string(),
              due: v.string(),
              info_total_quantity: v.string(),
              quantity: v.string(),
              quantity_name: v.string(),
              subtotal: v.string(),
              vat_percent: v.string(),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.nullable(v.string())),
        bank_details_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.nullable(v.string()),
              exempted: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              reason: v.nullable(v.string()),
            }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
        payment_period: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        next_invoice_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        end_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        frequency_count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        frequency_duration: v.optional(
          v.picklist(['day', 'week', 'month', 'trimester', 'semester', 'year']),
        ),
        discount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        discount_mode: v.optional(v.nullable(v.literal('percent'))),
        discount_start_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        discount_end_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        details: v.optional(v.nullable(v.string())),
        orders_plan: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      end_at: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      model: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    }),
                  ),
                ),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(v.array(InvoiceSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(RelationshipSchema)),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        is_customer: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_supplier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_prospect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        importance_level: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        rating: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        balance_initial_amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_notifying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        note: v.optional(v.string()),
        reference: v.optional(v.nullable(v.string())),
        tags: v.optional(v.nullable(v.string())),
        discount: v.optional(v.nullable(v.string())),
        details: v.optional(v.nullable(v.string())),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file: v.optional(v.file()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(RuleSchema)),
  postAppsAppIdRules: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/rules/',
      tags: ['hidden'],
      summary: 'Create a rule',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conditions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('[property, comparator, value]'),
                ),
              ),
            ),
            v.description('[ [property, comparator, value], ... ]'),
          ),
        ),
        on_event: v.optional(v.pipe(v.string(), v.metadata({ examples: ['transaction.created'] }))),
        parameter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['account'] }))),
        value: v.optional(v.pipe(v.string(), v.metadata({ examples: ['64'] }))),
        priority: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        model: v.optional(v.pipe(v.string(), v.metadata({ examples: ['transaction'] }))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conditions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('[property, comparator, value]'),
                ),
              ),
            ),
            v.description('[ [property, comparator, value], ... ]'),
          ),
        ),
        on_event: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['transaction.creating'] })),
        ),
        parameter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['account'] }))),
        value: v.optional(v.pipe(v.string(), v.metadata({ examples: ['64'] }))),
        priority: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(SalesDocumentModelSchema)),
  postAppsAppIdSalesdocumentmodels: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/salesdocumentmodels',
      tags: ['hidden'],
      summary: 'Create a sales document model',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        title: v.optional(v.string()),
        content: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SalesLineSchema),
          ),
        ),
        columns: v.optional(
          v.partial(
            v.object({
              amount: v.string(),
              designation: v.string(),
              discount: v.string(),
              due: v.string(),
              info_total_quantity: v.string(),
              quantity: v.string(),
              quantity_name: v.string(),
              subtotal: v.string(),
              vat_percent: v.string(),
            }),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
        title: v.optional(v.string()),
        content: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SalesLineSchema),
          ),
        ),
        columns: v.optional(
          v.partial(
            v.object({
              amount: v.string(),
              designation: v.string(),
              discount: v.string(),
              due: v.string(),
              info_total_quantity: v.string(),
              quantity: v.string(),
              quantity_name: v.string(),
              subtotal: v.string(),
              vat_percent: v.string(),
            }),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(SEPAMandateSchema)),
  postAppsAppIdSepamandates: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/',
      tags: ['Payments'],
      summary: 'Create a SEPAMandate',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        customer_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        customer_person_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        old_mandate_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        mandate_id: v.string(),
        signed_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        electronic_signature: v.optional(v.string()),
        customer_name: v.optional(v.string()),
        iban: v.string(),
        bic: v.string(),
        is_first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
  postAppsAppIdSepamandatesCredittransfer: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/credittransfer',
      tags: ['Payments'],
      summary: 'Preview sepa credit transfer file',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        amounts: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        debtor_name: v.optional(v.string()),
        debtor_iban: v.optional(v.string()),
        debtor_bic: v.optional(v.string()),
        btchBookg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        invoices_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
  postAppsAppIdSepamandatesDirectdebit: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/directdebit',
      tags: ['Payments'],
      summary: 'Download sepa direct debit file',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        invoices_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        amounts: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        creditor_name: v.optional(v.string()),
        creditor_iban: v.optional(v.string()),
        creditor_bic: v.optional(v.string()),
        creditor_ics: v.optional(v.string()),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        customer_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        customer_person_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        old_mandate_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        mandate_id: v.optional(v.string()),
        signed_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        electronic_signature: v.optional(v.string()),
        customer_name: v.optional(v.string()),
        iban: v.optional(v.string()),
        bic: v.optional(v.string()),
        is_first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        key: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({
              examples: [
                {
                  'accounting.export.journals.VE': 'VE',
                  'accounting.template.color-primary': '#003B51',
                },
              ],
            }),
          ),
        ),
        key: v.optional(v.string()),
        value: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        documentId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        email: v.string(),
        firstname: v.string(),
        lastname: v.string(),
        phone: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.string(),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        period: v.optional(
          v.picklist(['hourly', 'daily', 'weekly', 'monthly', 'quarterly', 'yearly']),
        ),
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        object: v.optional(
          v.picklist(['invoice', 'quote', 'purchase', 'transaction', 'payment', 'relationship']),
        ),
        object_property: v.optional(v.string()),
        calcul: v.optional(v.picklist(['sum', 'avg', 'count'])),
        methods: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('[object_property, calcul]'),
              ),
            ),
          ),
        ),
        object_date_property: v.optional(v.string()),
        group_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        group_by_object_name: v.optional(v.string()),
        exclude_keys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(v.object({})),
        show_details: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.object({}))),
  getAppsAppIdStatisticsTimetablePurchases: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/statistics/timetable/purchases',
      tags: ['Statistics'],
      summary: 'Obtain statistics about timetable purchases',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        detailed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description(
                    'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
                  ),
                ),
              ),
            ),
            v.description('Array of intervals in days count'),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            balance: v.pipe(v.number(), v.integer()),
            count: v.pipe(v.number(), v.integer()),
            data: v.array(PurchaseSchema),
            interval: v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        detailed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description(
                    'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
                  ),
                ),
              ),
            ),
            v.description('Array of intervals in days count'),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            balance: v.pipe(v.number(), v.integer()),
            count: v.pipe(v.number(), v.integer()),
            data: v.array(InvoiceSchema),
            interval: v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        detailed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        start_at: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'now',
          ),
        ),
        period: v.optional(v.picklist(['monthly', 'quarterly', 'half-yearly', 'yearly'])),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
  postAppsAppIdSubscriptionAnchordate: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/anchordate',
      tags: ['hidden'],
      summary: 'Update anchor date',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        code: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stripe_plan: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ extras: v.array(v.string()), plans: v.array(v.string()) }))),
  deleteAppsAppIdSubscriptionPlan: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/subscription/plan',
      tags: ['hidden'],
      summary: 'End current plan',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ extras: v.array(v.string()), plans: v.array(v.string()) }))),
  getAppsAppIdSubscriptionPlansStripePlan: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/subscription/plans/{stripe_plan}',
      tags: ['hidden'],
      summary: 'Simulate a plan',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stripe_plan: v.string(),
        stripe_coupon: v.optional(v.nullable(v.string())),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stripe_plan: v.string(),
        stripe_source: v.optional(v.nullable(v.string())),
        stripe_coupon: v.optional(v.nullable(v.string())),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stripe_plan: v.string(),
        stripe_coupon: v.optional(v.nullable(v.string())),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stripe_source: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stripe_source: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stripe_source: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        object: v.optional(v.picklist(['invoice', 'quote', 'purchase', 'product'])),
      }),
    )
    .output(v.array(v.object({}))),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                  name: v.string(),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
            ),
          ),
        ),
      }),
    )
    .output(v.array(TransactionSchema)),
  postAppsAppIdTransactions: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/transactions/',
      tags: ['Transactions'],
      summary: 'Create a Transaction',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        contact_person_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cashflow_source_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_name: v.optional(v.string()),
        amount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        method: v.optional(
          v.picklist(['check', 'transfer', 'cash', 'creditcard', 'automatic_debit', 'creditnote']),
        ),
        received_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        label: v.optional(v.string()),
        details: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        data: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TransactionSchema),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        contact_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        contact_person_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cashflow_source_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        contact_name: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        method: v.optional(
          v.picklist(['check', 'transfer', 'cash', 'creditcard', 'automatic_debit', 'creditnote']),
        ),
        received_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        label: v.optional(v.string()),
        details: v.optional(v.string()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file: v.optional(v.file()),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        client_id: v.string(),
        client_secret: v.string(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        invoices_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
  postAppsAppIdUrssafPayment: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/urssaf/payment',
      tags: ['Payments'],
      summary: 'Send URSSAF request payment',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.picklist(['invoice', 'quote', 'contact']),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
  postAppsAppIdUrssafRegisterCustomer: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/urssaf/register_customer',
      tags: ['Payments'],
      summary: 'Register a person to URSSAF and create him a mandate',
      successDescription: 'Success',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    .input(v.object({ forgotten_password_token: v.string(), password: v.string() })),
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
    .input(v.object({ email: v.pipe(v.string(), v.email()), password: v.string() })),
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
      v.object({
        civility: v.optional(v.string()),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        password: v.optional(v.string()),
        email: v.optional(v.pipe(v.string(), v.email())),
        image: v.optional(v.file()),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
      v.object({
        email: v.pipe(v.string(), v.email()),
        password: v.string(),
        cgu: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        ),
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
    .input(v.object({ email: v.pipe(v.string(), v.email()) })),
  postServicesCollector: oc
    .route({
      method: 'POST',
      path: '/services/collector',
      tags: ['hidden'],
      summary: 'Push to purchase collector',
      successDescription: 'Success',
    })
    .input(v.object({ app_identifiant: v.string(), collector_key: v.string(), invoice: v.file() })),
  getServicesViesSiren: oc
    .route({
      method: 'GET',
      path: '/services/vies/{siren}',
      tags: ['hidden'],
      summary: 'Get VIES database informations from SIREN',
      successDescription: 'Success',
    })
    .input(v.object({ siren: v.string() })),
}

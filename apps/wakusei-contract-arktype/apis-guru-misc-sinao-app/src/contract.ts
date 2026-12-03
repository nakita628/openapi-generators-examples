import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(AppSchema).array()),
  postApps: oc
    .route({
      method: 'POST',
      path: '/apps',
      tags: ['hidden'],
      summary: 'Create an app',
      description: 'Create a new `App` with their organization profile',
      successDescription: 'Success',
    })
    .input(type({ organization_name: type('string').and(/\/^.*[a-z]+.*$\/i/) }))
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
    .input(type({ accessToken: type('string') }))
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
    .input(type({ accessToken: type('string') }))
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
      type({
        accessToken: type('string'),
        password: type('string'),
        'firstname?': type('string'),
        'lastname?': type('string'),
        cgu: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(PolicyProfileSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(AccessInvitationSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        email: type('string'),
        policy_profile_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'firstname?': type('string'),
        'lastname?': type('string'),
        'civility?': type('string'),
        'password?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PolicyProfileSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        userId: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        userId: type('string'),
        policy_profile_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        userId: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(AccountCategorySchema).array()),
  postAppsAppIdAccountcategories: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accountcategories/',
      tags: ['AccountCategories'],
      summary: 'Create a category',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'description?': type('string'),
        'type?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'description?': type('string'),
        'type?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(AccountSchema).array()),
  getAppsAppIdAccounts: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/accounts/',
      tags: ['Accounts'],
      summary: 'List Account',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(AccountSchema).array()),
  postAppsAppIdAccounts: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/accounts/',
      tags: ['Accounts'],
      summary: 'Create a Account',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'journalcode?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'keywords?': type('string'),
        'accounting_number?': type('string'),
        'is_cashflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_sales?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_purchase?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AccountSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'journalcode?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'keywords?': type('string'),
        'accounting_number?': type('string'),
        'is_cashflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_sales?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_purchase?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type({})),
  postAppsAppIdApikeys: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/apikeys',
      tags: ['Applications'],
      summary: 'Create new API key',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
        'api_partner_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type({})),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(AttachmentSchema).array()),
  postAppsAppIdAttachments: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/attachments',
      tags: ['Attachments'],
      summary: 'Attach a file on an object',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type("'none' | 'purchase' | 'invoice' | 'quote' | 'transaction' | 'relationship'"),
        'attachable_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file?': type('File'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('string'),
        type: type("'sap'"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('string'),
        type: type("'sap'"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        random: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(BankDetailsSchema).array()),
  postAppsAppIdBankdetails: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/bankdetails',
      tags: ['BankDetails'],
      summary: 'Create a BankDetails',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'iban?': type('string'),
        'bic?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'iban?': type('string'),
        'bic?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({})),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        item_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({})),
  getAppsAppIdBanksConnect: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/connect',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to connect a bank with Sinao',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'url?': 'string.url' })),
  postAppsAppIdBanksSynchronize: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/banks/synchronize',
      tags: ['hidden'],
      summary: 'Triggers synchronization at Bankin then synchronizes transactions with Sinao',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_incremential?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'url?': 'string.url' })),
  getAppsAppIdBanksIdFunnelSync: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/{id}/funnel/sync',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to start manually a synchronization (SCA)',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'url?': 'string.url' })),
  getAppsAppIdBanksIdFunnelValidate: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/banks/{id}/funnel/validate',
      tags: ['hidden'],
      summary: 'Get the link to the funnel to validate a pro item (SCA)',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'url?': 'string.url' })),
  postAppsAppIdBanksIdSelectAccounts: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/banks/{id}/select_accounts',
      tags: ['hidden'],
      summary: 'Select accounts to synchronize',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bank_account_ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).array(),
            ),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(CashflowSourceSchema).array()),
  postAppsAppIdCashflowsources: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/cashflowsources/',
      tags: ['Sources'],
      summary: 'Create a CashflowSource',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'identifiant?': type('string'),
        'type?': type("'bank' | 'cashdesk' | 'waiting'"),
        'balance_amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'account_type?': type(
          "'checking' | 'card' | 'savings' | 'special' | 'securities' | 'loan' | 'life_insurance' | 'unknown' | 'pending' | 'share_savings_plan'",
        ),
        'parent_cashflow_source_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'identifiant?': type('string'),
        'type?': type("'bank' | 'cashdesk' | 'waiting'"),
        'balance_amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'account_type?': type(
          "'checking' | 'card' | 'savings' | 'special' | 'securities' | 'loan' | 'life_insurance' | 'unknown' | 'pending' | 'share_savings_plan'",
        ),
        'parent_cashflow_source_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        contacts: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'type?': "'organization' | 'person'",
                }),
              ).array(),
            ),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'from?': type('string.email'),
        'messages?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'content?': 'string',
              'documents?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'type?': "'invoice' | 'quote' | 'attachment'",
                  }),
                ).array(),
              ),
              'recipients?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.email[]'),
              'recipients_bcc?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.email[]'),
              'recipients_cc?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.email[]'),
              'title?': 'string',
            }),
          ).array(),
        ),
        'need_copy_bcc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'from?': type('string.email'),
        recipients: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.email[]'),
        'recipients_cc?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.email[]'),
        'recipients_bcc?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.email[]'),
        'title?': type('string'),
        'body?': type('string'),
        documents: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'type?': "'invoice' | 'quote' | 'attachment'",
            }),
          ).array(),
        ),
        'need_copy_bcc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'phones?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'emails?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'nic?': type(type('string').and(/\/^[0-9]{5}$\/i/)).or('null'),
        'place?': type({
          'administrative_area_level1?': 'string',
          'administrative_area_level2?': 'string',
          'administrative_area_level3?': 'string',
          'country?': 'string',
          'countryiso2?': 'string',
          'formatted_address?': type('string').describe(
            'Address formatted for intelligent analysis by google maps',
          ),
          'latitude?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'locality?': 'string',
          'longitude?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'postal_code?': 'string',
          'route?': 'string',
          'route2?': 'string',
          'street_number?': 'string',
          'sublocality?': 'string',
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(ExportEntitySchema).array()),
  postAppsAppIdExports: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/exports',
      tags: ['Exports'],
      summary: 'Create a ExportEntity',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'uuid?': 'string' })),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        login: type('string'),
        password: type('string'),
        base: type('string').and(/\/^3[A-Z]{3,}$\/i/),
        cnx: type('string'),
      }),
    )
    .output(type({ 'uuid?': 'string' })),
  getAppsAppIdExportsDownload: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports/download',
      tags: ['Exports'],
      summary: 'Download the export entity as zip',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'universal' | 'quadra' | 'fiducial' | 'acd'"),
        'export_entities_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportEntitySchema).array()),
  getAppsAppIdExportsId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/exports/{id}',
      tags: ['Exports'],
      summary: 'Get a ExportEntity',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(InvoiceSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_infos?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Customer addresss (street number and address) obtained from customer object or set manually',
              ),
              'address2?': type('string | null').describe(
                'Customer address subline obtained from customer object or set manually',
              ),
              'details?': 'string | null',
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Customer name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'third_account?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Third account addresss (street number and address) obtained from customer object or set manually',
              ),
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Third account name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'title?': type('string | null'),
        'content?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SalesLineSchema).array(),
        ),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'reference?': type('string | null'),
        'discount?': type({
          'amount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'name?': 'string',
          'percent?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'currency?': type('string'),
        'legal_notice?': type('string | null'),
        'bank_details_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'vat_exemption?': type({
          'article?': 'string | null',
          'exempted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('specify if exempted or not'),
          'reason?': type('string | null').describe('example : micro for microentrepreneur'),
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'downpayments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).array(),
            ),
          ).or('null'),
        ),
        'downpayment_cash?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'avoid_of?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'delivered_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'payment_period?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'payment_methods?': type('string'),
        'number_from_other_software?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InvoiceSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'template?': type("'delivery' | 'command' | null"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
  getAppsAppIdInvoicesNextnumber: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/invoices/nextnumber',
      tags: ['Invoices'],
      summary: 'Get the next invoice number for preview',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'written_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_infos?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Customer addresss (street number and address) obtained from customer object or set manually',
              ),
              'address2?': type('string | null').describe(
                'Customer address subline obtained from customer object or set manually',
              ),
              'details?': 'string | null',
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Customer name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'third_account?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Third account addresss (street number and address) obtained from customer object or set manually',
              ),
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Third account name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'title?': type('string | null'),
        'content?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SalesLineSchema).array(),
        ),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'reference?': type('string | null'),
        'discount?': type({
          'amount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'name?': 'string',
          'percent?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'currency?': type('string'),
        'legal_notice?': type('string | null'),
        'bank_details_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'vat_exemption?': type({
          'article?': 'string | null',
          'exempted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('specify if exempted or not'),
          'reason?': type('string | null').describe('example : micro for microentrepreneur'),
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'downpayments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).array(),
            ),
          ).or('null'),
        ),
        'downpayment_cash?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'avoid_of?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'delivered_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'payment_period?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'payment_methods?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file?': type('File'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_date?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'template?': type("'delivery' | 'command' | null"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'template?': type('string | null'),
        'disable_cache?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
        'base64?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tag?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tag?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type("'draft' | 'final' | 'paid'"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(SinaoOrganizationSchema).array()),
  postAppsAppIdOrganization: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/organization',
      tags: ['Organization profile'],
      summary: 'Update organization profile for current app',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').and(/\/^.*[a-z]+.*$\/i/),
        'billing_name?': type('string'),
        'logo?': type('string | string.url'),
        'legal_form?': type('string'),
        'country_iso2?': type('string'),
        'founding_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'founding_location?': type('string'),
        'dissolution_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'closeaccounting_period?': type('string'),
        'national_id?': type('string'),
        'trade_directory_registration?': type('string'),
        'vat_id?': type('string | null'),
        'code_naf?': type(type('string').and(/\/^[0-9]+[a-z]$\/i/)).or('null'),
        'number_of_employees?': type('string'),
        'industry?': type('string'),
        'slogan?': type('string'),
        'rcs?': type('string'),
        'greffe?': type('string'),
        'sap_number_registration?': type(type('string').and(/\/^SAP[0-9]{9}$\/i/)).or('null'),
        'sap_activities?': type('string | null'),
        'sap_date_registration?': type(
          type('string').and(/\/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$\/i/),
        ).or('null'),
        'capital?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(ContactOrganizationSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').and(/\/^.*[a-z0-9]+.*$\/i/),
        'billing_name?': type('string'),
        'logo?': type('string | string.url'),
        'legal_form?': type('string'),
        'country_iso2?': type('string'),
        'founding_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'founding_location?': type('string'),
        'dissolution_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'vat_system?': type('string'),
        'closeaccounting_period?': type('string'),
        'national_id?': type('string'),
        'vat_id?': type('string | null'),
        'code_naf?': type(type('string').and(/\/^[0-9]{4}[a-z]$\/i/)).or('null'),
        'number_of_employees?': type('string'),
        'slogan?': type('string'),
        'rcs?': type('string'),
        'greffe?': type('string'),
        'capital?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ContactOrganizationSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').and(/\/^.*[a-z]+.*$\/i/),
        'billing_name?': type('string'),
        'logo?': type('string | string.url'),
        'legal_form?': type('string'),
        'country_iso2?': type('string'),
        'founding_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'founding_location?': type('string'),
        'dissolution_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'vat_system?': type('string'),
        'closeaccounting_period?': type('string'),
        'national_id?': type('string'),
        'vat_id?': type('string | null'),
        'code_naf?': type(type('string').and(/\/^[0-9]{4}[a-z]$\/i/)).or('null'),
        'number_of_employees?': type('string'),
        'slogan?': type('string'),
        'rcs?': type('string'),
        'greffe?': type('string'),
        'capital?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(PaymentSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(ContactPersonSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'civility?': type('string'),
        lastname: type('string'),
        'firstname?': type('string'),
        'picture?': type('string | string.url'),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ContactPersonSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'civility?': type('string | null'),
        'lastname?': type('string'),
        'firstname?': type('string'),
        'picture?': type('string | string.url'),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(ProductCategorySchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
        'image?': type('File | string.url'),
        'parent_category_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
        'image?': type('File | string.url'),
        'parent_category_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(ProductSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string'),
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_accurately?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vat_percent?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'image?': type('File | string.url'),
        'lifetime?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string'),
        'type?': type("'product' | 'service'"),
        'quantity_name?': type('string'),
        'reference?': type('string'),
        'account_id?': type('string'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'category_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ProductSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_accurately?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vat_percent?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'image?': type('File | string.url'),
        'lifetime?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string'),
        'type?': type("'product' | 'service'"),
        'quantity_name?': type('string'),
        'reference?': type('string'),
        'account_id?': type('string'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'category_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file?': type('File'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(ProductStockSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        product_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'purchase_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bar_code?': type('string'),
        'location?': type('string'),
        'entered_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expired_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cost_amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'use_duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'purchase_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bar_code?': type('string'),
        'location?': type('string'),
        'entered_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expired_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cost_amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'use_duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comment?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'current_return_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'use_duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comment?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'future_return_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'comment?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'account' | 'supplier' | 'balance'").array(),
        ),
      }),
    )
    .output(type(PurchaseSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'invoice?': type('File'),
        'account_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'supplier_organization_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'title?': type('string'),
        'supplier_name?': type('string'),
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_tax?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string'),
        'vat_detail?': type({}),
        'billed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'comment?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'vat_repayment?': type("'payment' | 'billing'"),
        'payment_deadline_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'payment_account_number?': type('string | null'),
        'payment_routing_number?': type('string | null'),
        'payment_swift?': type('string | null'),
        'payment_iban?': type('string | null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PurchaseSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'account_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'supplier_organization_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'title?': type('string'),
        'supplier_name?': type('string'),
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_tax?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string'),
        'vat_detail?': type({}),
        'billed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'comment?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'vat_repayment?': type("'payment' | 'billing'"),
        'payment_deadline_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'payment_account_number?': type('string | null'),
        'payment_routing_number?': type('string | null'),
        'payment_swift?': type('string | null'),
        'payment_iban?': type('string | null'),
        'purchase_lines?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'account_id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'amount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            }),
          ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file?': type('File'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tag?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tag?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type("'completed' | 'paid'"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(QuoteSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_infos?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Customer addresss (street number and address) obtained from customer object or set manually',
              ),
              'address2?': type('string | null').describe(
                'Customer address subline obtained from customer object or set manually',
              ),
              'details?': 'string | null',
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Customer name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'third_account?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Third account addresss (street number and address) obtained from customer object or set manually',
              ),
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Third account name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'title?': type('string'),
        'content?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SalesLineSchema).array(),
        ),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'reference?': type('string'),
        'discount?': type({
          'amount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'name?': 'string',
          'percent?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'currency?': type('string'),
        'legal_notice?': type('string'),
        'bank_details_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'vat_exemption?': type({
          'article?': 'string',
          'exempted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'reason?': 'string',
        }),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'downpayment_request?': type({
          'amount?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Use downpayment request value for fix downpayment'),
          'percent?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Use downpayment request in percent for variable downpayment'),
        }),
        'commercialvalidity_deadline?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'number_from_other_software?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QuoteSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'template?': type("'delivery' | 'command' | null"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'written_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_infos?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Customer addresss (street number and address) obtained from customer object or set manually',
              ),
              'address2?': type('string | null').describe(
                'Customer address subline obtained from customer object or set manually',
              ),
              'details?': 'string | null',
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Customer name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'third_account?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Third account addresss (street number and address) obtained from customer object or set manually',
              ),
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Third account name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'title?': type('string'),
        'content?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SalesLineSchema).array(),
        ),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'reference?': type('string'),
        'discount?': type({
          'amount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'name?': 'string',
          'percent?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'currency?': type('string'),
        'legal_notice?': type('string'),
        'bank_details_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'vat_exemption?': type({
          'article?': 'string',
          'exempted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'reason?': 'string',
        }),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'downpayment_request?': type({
          'amount?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Use downpayment request value for fix downpayment'),
          'percent?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Use downpayment request in percent for variable downpayment'),
        }),
        'commercialvalidity_deadline?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file?': type('File'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        percent: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'template?': type("'delivery' | 'command' | null"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'template?': type("'delivery' | 'command' | null"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        progress: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tag?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tag?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type("'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'template?': type("'delivery' | 'command' | null"),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'replace_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        type: type("'transaction' | 'sales' | 'purchase'"),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        movements: type({
          'amount?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Payment amount in cents'),
          'id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Object id -- create object when null (usefull for cashdesk or waiting entries)',
            ),
          'type?':
            "'account' | 'purchase' | 'sales' | 'bank_entry' | 'cashdesk_entry' | 'waiting_entry'",
        }).describe(
          'List of objects to reconcile with the parent object. The parent object and the children must be different, a transaction cannot be reconciled with another transaction. In this type of case, for example where a transaction was immediately refunded without going through an invoice, the transactions must be categorized in the same account',
        ),
        'paid_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'rule?': type({
          'conditions?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe('[property, comparator, value]'),
              ).array(),
            )
            .describe('[ [property, comparator, value], ... ]'),
          'on_event?': type('string').describe(
            'Event like model.event, event in [saved, created, updated, deleted]',
          ),
          'parameter?': 'string',
          'value?': 'string',
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type("'transaction' | 'sales' | 'purchase'"),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReconciliationSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(RecurringInvoiceSchema).array()),
  postAppsAppIdRecurringinvoices: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/recurringinvoices',
      tags: ['hidden'],
      summary: 'Create a RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_infos?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Customer addresss (street number and address) obtained from customer object or set manually',
              ),
              'address2?': type('string | null').describe(
                'Customer address subline obtained from customer object or set manually',
              ),
              'details?': 'string | null',
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Customer name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'title?': type('string | null'),
        'content?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SalesLineSchema).array(),
            ),
          ).or('null'),
        ),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'currency?': type('string'),
        'legal_notice?': type('string | null'),
        'bank_details_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'vat_exemption?': type({
          'article?': 'string | null',
          'exempted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'reason?': 'string | null',
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'payment_period?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_invoice_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'end_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        frequency_count: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        frequency_duration: type("'day' | 'week' | 'month' | 'trimester' | 'semester' | 'year'"),
        'discount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'discount_mode?': type("'percent' | null"),
        'discount_start_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'discount_end_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'details?': type('string | null'),
        'orders_plan?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'end_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'model?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                }),
              ).array(),
            ),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RecurringInvoiceSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(type('unknown[]')),
  getAppsAppIdRecurringinvoicesId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/recurringinvoices/{id}',
      tags: ['hidden'],
      summary: 'Get a RecurringInvoice',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_infos?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'address?': type('string | null').describe(
                'Customer addresss (street number and address) obtained from customer object or set manually',
              ),
              'address2?': type('string | null').describe(
                'Customer address subline obtained from customer object or set manually',
              ),
              'details?': 'string | null',
              'id?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'location?': type('string | null').describe(
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
              ),
              'name?': type('string | null').describe(
                'Customer name obtained from customer object or set manually',
              ),
              'type?': "'organization' | 'person'",
            }),
          ).or('null'),
        ),
        'title?': type('string | null'),
        'content?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SalesLineSchema).array(),
            ),
          ).or('null'),
        ),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'currency?': type('string'),
        'legal_notice?': type('string | null'),
        'bank_details_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'vat_exemption?': type({
          'article?': 'string | null',
          'exempted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'reason?': 'string | null',
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
        'payment_period?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_invoice_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'end_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'frequency_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'frequency_duration?': type("'day' | 'week' | 'month' | 'trimester' | 'semester' | 'year'"),
        'discount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'discount_mode?': type("'percent' | null"),
        'discount_start_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'discount_end_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'details?': type('string | null'),
        'orders_plan?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'end_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'model?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                }),
              ).array(),
            ),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(InvoiceSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(RelationshipSchema).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_customer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_supplier?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_prospect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'importance_level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'balance_initial_amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_notifying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'note?': type('string'),
        'reference?': type('string | null'),
        'tags?': type('string | null'),
        'discount?': type('string | null'),
        'details?': type('string | null'),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file?': type('File'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(RuleSchema).array()),
  postAppsAppIdRules: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/rules/',
      tags: ['hidden'],
      summary: 'Create a rule',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'conditions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('[property, comparator, value]'),
            ).array(),
          )
          .describe('[ [property, comparator, value], ... ]'),
        'on_event?': type('string'),
        'parameter?': type('string'),
        'value?': type('string'),
        'priority?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'model?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'conditions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('[property, comparator, value]'),
            ).array(),
          )
          .describe('[ [property, comparator, value], ... ]'),
        'on_event?': type('string'),
        'parameter?': type('string'),
        'value?': type('string'),
        'priority?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(SalesDocumentModelSchema).array()),
  postAppsAppIdSalesdocumentmodels: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/salesdocumentmodels',
      tags: ['hidden'],
      summary: 'Create a sales document model',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'title?': type('string'),
        'content?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SalesLineSchema).array(),
        ),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'title?': type('string'),
        'content?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SalesLineSchema).array(),
        ),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(SEPAMandateSchema).array()),
  postAppsAppIdSepamandates: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/',
      tags: ['Payments'],
      summary: 'Create a SEPAMandate',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer_organization_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer_person_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'old_mandate_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        mandate_id: type('string'),
        signed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'electronic_signature?': type('string'),
        'customer_name?': type('string'),
        iban: type('string'),
        bic: type('string'),
        'is_first?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
  postAppsAppIdSepamandatesCredittransfer: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/credittransfer',
      tags: ['Payments'],
      summary: 'Preview sepa credit transfer file',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'amounts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'debtor_name?': type('string'),
        'debtor_iban?': type('string'),
        'debtor_bic?': type('string'),
        'btchBookg?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoices_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
  postAppsAppIdSepamandatesDirectdebit: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/sepamandates/directdebit',
      tags: ['Payments'],
      summary: 'Download sepa direct debit file',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoices_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'amounts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'creditor_name?': type('string'),
        'creditor_iban?': type('string'),
        'creditor_bic?': type('string'),
        'creditor_ics?': type('string'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer_organization_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer_person_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'old_mandate_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mandate_id?': type('string'),
        'signed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'electronic_signature?': type('string'),
        'customer_name?': type('string'),
        'iban?': type('string'),
        'bic?': type('string'),
        'is_first?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'key?': type('string'),
      }),
    )
    .output(type({})),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'settings?': type({ '[string]': 'string' }),
        'key?': type('string'),
        'value?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        documentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        email: type('string'),
        firstname: type('string'),
        lastname: type('string'),
        phone: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'period?': type("'hourly' | 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'"),
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'object?': type(
          "'invoice' | 'quote' | 'purchase' | 'transaction' | 'payment' | 'relationship'",
        ),
        'object_property?': type('string'),
        'calcul?': type("'sum' | 'avg' | 'count'"),
        'methods?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]')
              .describe('[object_property, calcul]'),
          ).array(),
        ),
        'object_date_property?': type('string'),
        'group_by?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'group_by_object_name?': type('string'),
        'exclude_keys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'search?': type('string'),
        'filters?': type({}),
        'show_details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(type({})).array()),
  getAppsAppIdStatisticsTimetablePurchases: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/statistics/timetable/purchases',
      tags: ['Statistics'],
      summary: 'Obtain statistics about timetable purchases',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groups?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                  ).array(),
                )
                .describe(
                  'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
                ),
            ).array(),
          )
          .describe('Array of intervals in days count'),
      }),
    )
    .output(
      type(
        type({
          'balance?': 'number.integer',
          'count?': 'number.integer',
          'data?': type(PurchaseSchema).array(),
          'interval?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).array(),
        }),
      ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groups?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                  ).array(),
                )
                .describe(
                  'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
                ),
            ).array(),
          )
          .describe('Array of intervals in days count'),
      }),
    )
    .output(
      type(
        type({
          'balance?': 'number.integer',
          'count?': 'number.integer',
          'data?': type(InvoiceSchema).array(),
          'interval?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).array(),
        }),
      ).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': type("'monthly' | 'quarterly' | 'half-yearly' | 'yearly'"),
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type({})),
  postAppsAppIdSubscriptionAnchordate: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/subscription/anchordate',
      tags: ['hidden'],
      summary: 'Update anchor date',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        code: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stripe_plan: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'extras?': 'string[]', 'plans?': 'string[]' })),
  deleteAppsAppIdSubscriptionPlan: oc
    .route({
      method: 'DELETE',
      path: '/apps/{appId}/subscription/plan',
      tags: ['hidden'],
      summary: 'End current plan',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'extras?': 'string[]', 'plans?': 'string[]' })),
  getAppsAppIdSubscriptionPlansStripePlan: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}/subscription/plans/{stripe_plan}',
      tags: ['hidden'],
      summary: 'Simulate a plan',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stripe_plan: type('string'),
        'stripe_coupon?': type('string | null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stripe_plan: type('string'),
        'stripe_source?': type('string | null'),
        'stripe_coupon?': type('string | null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stripe_plan: type('string'),
        'stripe_coupon?': type('string | null'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stripe_source: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stripe_source: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stripe_source: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'object?': type("'invoice' | 'quote' | 'purchase' | 'product'"),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'search?': type('string'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
              'name?': 'string',
              'value?': 'string',
            }),
          ).array(),
        ),
        'order?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        ),
      }),
    )
    .output(type(TransactionSchema).array()),
  postAppsAppIdTransactions: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/transactions/',
      tags: ['Transactions'],
      summary: 'Create a Transaction',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_organization_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_person_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'account_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cashflow_source_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_name?': type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'method?': type(
          "'check' | 'transfer' | 'cash' | 'creditcard' | 'automatic_debit' | 'creditnote'",
        ),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'label?': type('string'),
        'details?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        data: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransactionSchema).array(),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_organization_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_person_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'account_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cashflow_source_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'contact_name?': type('string'),
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'method?': type(
          "'check' | 'transfer' | 'cash' | 'creditcard' | 'automatic_debit' | 'creditnote'",
        ),
        'received_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'label?': type('string'),
        'details?': type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file?': type('File'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        client_id: type('string'),
        client_secret: type('string'),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoices_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
  postAppsAppIdUrssafPayment: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/urssaf/payment',
      tags: ['Payments'],
      summary: 'Send URSSAF request payment',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type("'invoice' | 'quote' | 'contact'"),
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(type({})),
  postAppsAppIdUrssafRegisterCustomer: oc
    .route({
      method: 'POST',
      path: '/apps/{appId}/urssaf/register_customer',
      tags: ['Payments'],
      summary: 'Register a person to URSSAF and create him a mandate',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ forgotten_password_token: type('string'), password: type('string') })),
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
    .input(type({ email: type('string.email'), password: type('string') })),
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
      type({
        'civility?': type('string'),
        'firstname?': type('string'),
        'lastname?': type('string'),
        'password?': type('string'),
        'email?': type('string.email'),
        'image?': type('File'),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
      type({
        email: type('string.email'),
        password: type('string'),
        cgu: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'firstname?': type('string'),
        'lastname?': type('string'),
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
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
    .input(type({ email: type('string.email') })),
  postServicesCollector: oc
    .route({
      method: 'POST',
      path: '/services/collector',
      tags: ['hidden'],
      summary: 'Push to purchase collector',
      successDescription: 'Success',
    })
    .input(
      type({
        app_identifiant: type('string'),
        collector_key: type('string'),
        invoice: type('File'),
      }),
    ),
  getServicesViesSiren: oc
    .route({
      method: 'GET',
      path: '/services/vies/{siren}',
      tags: ['hidden'],
      summary: 'Get VIES database informations from SIREN',
      successDescription: 'Success',
    })
    .input(type({ siren: type('string') })),
}

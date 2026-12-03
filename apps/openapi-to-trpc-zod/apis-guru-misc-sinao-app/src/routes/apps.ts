import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure
    .input(z.object({ organization_name: z.string().regex(/\/^.*[a-z]+.*$\/i/) }))
    .output(AppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAccessInviteAccessToken: t.procedure
    .input(z.object({ accessToken: z.string() }))
    .output(AccessInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAccessInviteAccessToken: t.procedure
    .input(z.object({ accessToken: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAccessInviteAccessTokenRegister: t.procedure
    .input(
      z.object({
        accessToken: z.string(),
        password: z.string(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        cgu: z.boolean(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppId: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccess: t.procedure
    .input(
      z.object({
        appId: z.int(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PolicyProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessInvite: t.procedure
    .input(
      z.object({
        appId: z.int(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccessInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccessInvite: t.procedure
    .input(
      z.object({
        appId: z.int(),
        email: z.string(),
        policy_profile_id: z.int().min(0),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        civility: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .output(AccessInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccessInviteId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessProfiles: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(z.array(PolicyProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessUserId: t.procedure
    .input(z.object({ appId: z.int(), userId: z.string() }))
    .output(PolicyProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccessUserId: t.procedure
    .input(z.object({ appId: z.int(), userId: z.string(), policy_profile_id: z.int().min(0) }))
    .output(PolicyProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccessUserId: t.procedure
    .input(z.object({ appId: z.int(), userId: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountcategories: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccountCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountcategories: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(AccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountcategoriesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(AccountCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountcategoriesId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(AccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccountcategoriesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountingEntries: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccounts: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccounts: t.procedure
    .input(
      z.object({
        appId: z.int(),
        journalcode: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        keywords: z.string().exactOptional(),
        accounting_number: z.string().exactOptional(),
        is_cashflow: z.boolean().exactOptional(),
        is_sales: z.boolean().exactOptional(),
        is_purchase: z.boolean().exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountsBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(AccountSchema) }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        journalcode: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        keywords: z.string().exactOptional(),
        accounting_number: z.string().exactOptional(),
        is_cashflow: z.boolean().exactOptional(),
        is_sales: z.boolean().exactOptional(),
        is_purchase: z.boolean().exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccountsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdApikeys: t.procedure
    .input(
      z.object({
        appId: z.int(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdApikeys: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z.string(),
        api_partner_id: z.int().nullable().exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdApikeysId: t.procedure
    .input(z.object({ appId: z.int(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdApipartners: t.procedure
    .input(
      z.object({
        appId: z.int(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachments: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsAppIdAttachments: t.procedure.input(z.object({ appId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppsAppIdAttachments: t.procedure
    .input(
      z.object({
        appId: z.int(),
        type: z.enum(['none', 'purchase', 'invoice', 'quote', 'transaction', 'relationship']),
        attachable_id: z.int().exactOptional(),
        file: z.file().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsDownload: t.procedure
    .input(z.object({ appId: z.int(), ids: z.string(), type: z.literal('sap') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsSapDownload: t.procedure
    .input(z.object({ appId: z.int(), ids: z.string(), type: z.literal('sap') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAttachmentsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsIdPdf: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), random: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBankdetails: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(BankDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBankdetails: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        bic: z.string().exactOptional(),
      }),
    )
    .output(BankDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBankdetailsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(BankDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBankdetailsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        name: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        bic: z.string().exactOptional(),
      }),
    )
    .output(BankDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBankdetailsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanks: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBanks: t.procedure
    .input(z.object({ appId: z.int(), item_id: z.int() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksConnect: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(z.object({ url: z.url().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBanksSynchronize: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int().exactOptional(),
        is_incremential: z.boolean().exactOptional(),
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelEdit: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(z.object({ url: z.url().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelSync: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(z.object({ url: z.url().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelValidate: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(z.object({ url: z.url().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBanksIdSelectAccounts: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        bank_account_ids: z.array(z.int()).nullable().exactOptional(),
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdCashflowsources: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CashflowSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdCashflowsources: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z.string().exactOptional(),
        identifiant: z.string().exactOptional(),
        type: z.enum(['bank', 'cashdesk', 'waiting']).exactOptional(),
        balance_amount: z.int().exactOptional(),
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
        parent_cashflow_source_id: z.int().exactOptional(),
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdCashflowsourcesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(CashflowSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdCashflowsourcesId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        name: z.string().exactOptional(),
        identifiant: z.string().exactOptional(),
        type: z.enum(['bank', 'cashdesk', 'waiting']).exactOptional(),
        balance_amount: z.int().exactOptional(),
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
        parent_cashflow_source_id: z.int().exactOptional(),
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdCashflowsourcesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdContactsMerge: t.procedure
    .input(
      z.object({
        appId: z.int(),
        contacts: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              type: z.enum(['organization', 'person']).exactOptional(),
            }),
          )
          .nullable(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEmailBatch: t.procedure
    .input(
      z.object({
        appId: z.int(),
        from: z.email().exactOptional(),
        messages: z
          .array(
            z.object({
              content: z.string().exactOptional(),
              documents: z
                .array(
                  z.object({
                    id: z.int().exactOptional(),
                    type: z.enum(['invoice', 'quote', 'attachment']).exactOptional(),
                  }),
                )
                .exactOptional(),
              recipients: z.array(z.email()).exactOptional(),
              recipients_bcc: z.array(z.email()).exactOptional(),
              recipients_cc: z.array(z.email()).exactOptional(),
              title: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        need_copy_bcc: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEmailDocument: t.procedure
    .input(
      z.object({
        appId: z.int(),
        from: z.email().exactOptional(),
        recipients: z.array(z.email()),
        recipients_cc: z.array(z.email()).exactOptional(),
        recipients_bcc: z.array(z.email()).exactOptional(),
        title: z.string().exactOptional(),
        body: z.string().exactOptional(),
        documents: z.array(
          z.object({
            id: z.int().exactOptional(),
            type: z.enum(['invoice', 'quote', 'attachment']).exactOptional(),
          }),
        ),
        need_copy_bcc: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdEstablishmentsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(EstablishmentIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEstablishmentsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        name: z.string().exactOptional(),
        phones: z.array(z.string()).exactOptional(),
        emails: z.array(z.string()).exactOptional(),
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
            latitude: z.int().exactOptional(),
            locality: z.string().exactOptional(),
            longitude: z.int().exactOptional(),
            postal_code: z.string().exactOptional(),
            route: z.string().exactOptional(),
            route2: z.string().exactOptional(),
            street_number: z.string().exactOptional(),
            sublocality: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(EstablishmentIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdEstablishmentsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExports: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ExportEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdExports: t.procedure
    .input(z.object({ appId: z.int(), until: z.iso.datetime({ offset: true }) }))
    .output(ExportEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsAcdCompta: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(z.object({ uuid: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdExportsAcdCompta: t.procedure
    .input(
      z.object({
        appId: z.int(),
        login: z.string(),
        password: z.string(),
        base: z.string().regex(/\/^3[A-Z]{3,}$\/i/),
        cnx: z.string(),
      }),
    )
    .output(z.object({ uuid: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsDownload: t.procedure
    .input(
      z.object({
        appId: z.int(),
        format: z.enum(['universal', 'quadra', 'fiducial', 'acd']).exactOptional(),
        export_entities_ids: z.array(z.int()).exactOptional(),
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        since_last: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsMonths: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(z.array(ExportEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdExportsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoices: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoices: t.procedure
    .input(
      z.object({
        appId: z.int(),
        contact_infos: z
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
            id: z.int().exactOptional(),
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
              .meta({ description: 'Customer name obtained from customer object or set manually' })
              .exactOptional(),
            type: z.enum(['organization', 'person']).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        third_account: z
          .object({
            address: z
              .string()
              .nullable()
              .meta({
                description:
                  'Third account addresss (street number and address) obtained from customer object or set manually',
              })
              .exactOptional(),
            id: z.int().exactOptional(),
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
          .nullable()
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        content: z.array(SalesLineSchema).exactOptional(),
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
            amount: z.int().exactOptional(),
            name: z.string().exactOptional(),
            percent: z.int().exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().nullable().exactOptional(),
        bank_details_id: z.int().nullable().exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().nullable().exactOptional(),
            exempted: z
              .boolean()
              .meta({ description: 'specify if exempted or not' })
              .exactOptional(),
            reason: z
              .string()
              .nullable()
              .meta({ description: 'example : micro for microentrepreneur' })
              .exactOptional(),
          })
          .exactOptional(),
        tags: z.array(z.any()).nullable().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
        downpayments: z.array(z.int()).nullable().exactOptional(),
        downpayment_cash: z.int().nullable().exactOptional(),
        avoid_of: z.int().nullable().exactOptional(),
        delivered_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        payment_period: z.int().nullable().default(30).exactOptional(),
        payment_methods: z.string().default('virement bancaire, chèque').exactOptional(),
        number_from_other_software: z.string().exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(InvoiceSchema) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesBatch: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesDownload: t.procedure
    .input(
      z.object({
        appId: z.int(),
        ids: z.array(z.int()),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesFresh: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesNextnumber: t.procedure
    .input(
      z.object({ appId: z.int(), written_at: z.iso.datetime({ offset: true }).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesStatistics: t.procedure
    .input(
      z.object({
        appId: z.int(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        contact_infos: z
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
            id: z.int().exactOptional(),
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
              .meta({ description: 'Customer name obtained from customer object or set manually' })
              .exactOptional(),
            type: z.enum(['organization', 'person']).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        third_account: z
          .object({
            address: z
              .string()
              .nullable()
              .meta({
                description:
                  'Third account addresss (street number and address) obtained from customer object or set manually',
              })
              .exactOptional(),
            id: z.int().exactOptional(),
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
          .nullable()
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        content: z.array(SalesLineSchema).exactOptional(),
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
            amount: z.int().exactOptional(),
            name: z.string().exactOptional(),
            percent: z.int().exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().nullable().exactOptional(),
        bank_details_id: z.int().nullable().exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().nullable().exactOptional(),
            exempted: z
              .boolean()
              .meta({ description: 'specify if exempted or not' })
              .exactOptional(),
            reason: z
              .string()
              .nullable()
              .meta({ description: 'example : micro for microentrepreneur' })
              .exactOptional(),
          })
          .exactOptional(),
        tags: z.array(z.any()).nullable().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
        downpayments: z.array(z.int()).nullable().exactOptional(),
        downpayment_cash: z.int().nullable().exactOptional(),
        avoid_of: z.int().nullable().exactOptional(),
        delivered_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        payment_period: z.int().nullable().default(30).exactOptional(),
        payment_methods: z.string().default('virement bancaire, chèque').exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file: z.file().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file_id: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdAvoid: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdDuplicate: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdFinalize: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), force_date: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesIdPdf: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesIdPreviewJpg: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        template: z.string().nullable().exactOptional(),
        disable_cache: z.boolean().nullable().exactOptional(),
        base64: z.boolean().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdTag: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), tag: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesIdTag: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), tag: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdUpdatestatus: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        status: z.enum(['draft', 'final', 'paid']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdLogsAutoreconcile: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdLogsAutoreconcile: t.procedure.input(z.object({ appId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAppsAppIdLogsAutoreconcile: t.procedure.input(z.object({ appId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdOrganization: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(z.array(SinaoOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganization: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z
          .string()
          .regex(/\/^.*[a-z]+.*$\/i/)
          .exactOptional(),
        billing_name: z.string().exactOptional(),
        logo: z.xor([z.string(), z.url()]).exactOptional(),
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
        capital: z.int().exactOptional(),
      }),
    )
    .output(SinaoOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizations: t.procedure
    .input(
      z.object({
        appId: z.int(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ContactOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizations: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z.string().regex(/\/^.*[a-z0-9]+.*$\/i/),
        billing_name: z.string().exactOptional(),
        logo: z.xor([z.string(), z.url()]).exactOptional(),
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
        capital: z.int().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
      }),
    )
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizationsBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(ContactOrganizationSchema) }))
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizationsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ContactOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizationsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        name: z
          .string()
          .regex(/\/^.*[a-z]+.*$\/i/)
          .exactOptional(),
        billing_name: z.string().exactOptional(),
        logo: z.xor([z.string(), z.url()]).exactOptional(),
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
        capital: z.int().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
      }),
    )
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdOrganizationsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizationsIdRestore: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ContactOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPayments: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPaymentsRecipeBook: t.procedure.input(z.object({ appId: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdPaymentsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPaymentsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersons: t.procedure
    .input(
      z.object({
        appId: z.int(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ContactPersonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersons: t.procedure
    .input(
      z.object({
        appId: z.int(),
        civility: z.string().exactOptional(),
        lastname: z.string(),
        firstname: z.string().exactOptional(),
        picture: z.xor([z.string(), z.url()]).exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
      }),
    )
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersonsBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(ContactPersonSchema) }))
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersonsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ContactPersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersonsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        civility: z.string().nullable().exactOptional(),
        lastname: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        picture: z.xor([z.string(), z.url()]).exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
      }),
    )
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPersonsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersonsIdRestore: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ContactPersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPing: t.procedure.input(z.object({ appId: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdProductcategory: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ProductCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductcategory: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z.string(),
        image: z.xor([z.file(), z.url()]).exactOptional(),
        parent_category_id: z.int().exactOptional(),
      }),
    )
    .output(ProductCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductcategoryId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ProductCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductcategoryId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        name: z.string(),
        image: z.xor([z.file(), z.url()]).exactOptional(),
        parent_category_id: z.int().exactOptional(),
      }),
    )
    .output(ProductCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductcategoryId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProducts: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProducts: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z.string(),
        amount: z.int().exactOptional(),
        amount_accurately: z.int().exactOptional(),
        vat_percent: z.int().min(0).exactOptional(),
        image: z.xor([z.file(), z.url()]).exactOptional(),
        lifetime: z.int().exactOptional(),
        description: z.string().exactOptional(),
        type: z.enum(['product', 'service']).exactOptional(),
        quantity_name: z.string().exactOptional(),
        reference: z.string().exactOptional(),
        account_id: z.string().exactOptional(),
        tags: z.array(z.any()).exactOptional(),
        category_id: z.int().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(ProductSchema) }))
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        name: z.string().exactOptional(),
        amount: z.int().exactOptional(),
        amount_accurately: z.int().exactOptional(),
        vat_percent: z.int().min(0).exactOptional(),
        image: z.xor([z.file(), z.url()]).exactOptional(),
        lifetime: z.int().exactOptional(),
        description: z.string().exactOptional(),
        type: z.enum(['product', 'service']).exactOptional(),
        quantity_name: z.string().exactOptional(),
        reference: z.string().exactOptional(),
        account_id: z.string().exactOptional(),
        tags: z.array(z.any()).exactOptional(),
        category_id: z.int().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file: z.file().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductsIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file_id: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductstocks: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ProductStockSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocks: t.procedure
    .input(
      z.object({
        appId: z.int(),
        product_id: z.int(),
        purchase_id: z.int().exactOptional(),
        quantity: z.int().exactOptional(),
        bar_code: z.string().exactOptional(),
        location: z.string().exactOptional(),
        entered_at: z.iso.datetime({ offset: true }).exactOptional(),
        expired_at: z.iso.datetime({ offset: true }).exactOptional(),
        cost_amount: z.int().exactOptional(),
        use_duration: z.int().exactOptional(),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductstocksId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ProductStockSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        purchase_id: z.int().exactOptional(),
        bar_code: z.string().exactOptional(),
        location: z.string().exactOptional(),
        entered_at: z.iso.datetime({ offset: true }).exactOptional(),
        expired_at: z.iso.datetime({ offset: true }).exactOptional(),
        cost_amount: z.int().exactOptional(),
        use_duration: z.int().exactOptional(),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductstocksId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdDestruct: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        quantity: z.int().exactOptional(),
        comment: z.string().exactOptional(),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdRentalBack: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        quantity: z.int(),
        current_return_date: z.iso.datetime({ offset: true }).default('now').exactOptional(),
        use_duration: z.int().default(0).exactOptional(),
        comment: z.string().exactOptional(),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdRentalExit: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        quantity: z.int().exactOptional(),
        future_return_date: z.iso.datetime({ offset: true }).exactOptional(),
        comment: z.string().exactOptional(),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchases: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        expand: z.array(z.enum(['account', 'supplier', 'balance'])).exactOptional(),
      }),
    )
    .output(z.array(PurchaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchases: t.procedure
    .input(
      z.object({
        appId: z.int(),
        invoice: z.file().exactOptional(),
        account_id: z.int().exactOptional(),
        supplier_organization_id: z.int().exactOptional(),
        title: z.string().exactOptional(),
        supplier_name: z.string().exactOptional(),
        amount: z.int().exactOptional(),
        amount_tax: z.int().exactOptional(),
        currency: z.string().exactOptional(),
        vat_detail: z.object({}).exactOptional(),
        billed_at: z.iso.date().exactOptional(),
        comment: z.int().exactOptional(),
        tags: z.array(z.any()).exactOptional(),
        vat_repayment: z.enum(['payment', 'billing']).exactOptional(),
        payment_deadline_at: z.iso.date().nullable().exactOptional(),
        payment_account_number: z.string().nullable().exactOptional(),
        payment_routing_number: z.string().nullable().exactOptional(),
        payment_swift: z.string().nullable().exactOptional(),
        payment_iban: z.string().nullable().exactOptional(),
      }),
    )
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(PurchaseSchema) }))
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesBatch: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesDownload: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesStatistics: t.procedure
    .input(
      z.object({
        appId: z.int(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(PurchaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        account_id: z.int().exactOptional(),
        supplier_organization_id: z.int().exactOptional(),
        title: z.string().exactOptional(),
        supplier_name: z.string().exactOptional(),
        amount: z.int().exactOptional(),
        amount_tax: z.int().exactOptional(),
        currency: z.string().exactOptional(),
        vat_detail: z.object({}).exactOptional(),
        billed_at: z.iso.date().exactOptional(),
        comment: z.int().exactOptional(),
        tags: z.array(z.any()).exactOptional(),
        vat_repayment: z.enum(['payment', 'billing']).exactOptional(),
        payment_deadline_at: z.iso.date().nullable().exactOptional(),
        payment_account_number: z.string().nullable().exactOptional(),
        payment_routing_number: z.string().nullable().exactOptional(),
        payment_swift: z.string().nullable().exactOptional(),
        payment_iban: z.string().nullable().exactOptional(),
        purchase_lines: z
          .array(z.object({ account_id: z.int().exactOptional(), amount: z.int().exactOptional() }))
          .exactOptional(),
      }),
    )
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file: z.file().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file_id: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdOriginal: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdPreviewJpg: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdTag: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), tag: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesIdTag: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), tag: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdThumbnailJpg: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdUpdatestatus: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        status: z.enum(['completed', 'paid']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotes: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(QuoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotes: t.procedure
    .input(
      z.object({
        appId: z.int(),
        contact_infos: z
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
            id: z.int().exactOptional(),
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
              .meta({ description: 'Customer name obtained from customer object or set manually' })
              .exactOptional(),
            type: z.enum(['organization', 'person']).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        third_account: z
          .object({
            address: z
              .string()
              .nullable()
              .meta({
                description:
                  'Third account addresss (street number and address) obtained from customer object or set manually',
              })
              .exactOptional(),
            id: z.int().exactOptional(),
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
          .nullable()
          .exactOptional(),
        title: z.string().exactOptional(),
        content: z.array(SalesLineSchema).exactOptional(),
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
            amount: z.int().exactOptional(),
            name: z.string().exactOptional(),
            percent: z.int().exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().exactOptional(),
        bank_details_id: z.int().nullable().exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().exactOptional(),
            exempted: z.boolean().exactOptional(),
            reason: z.string().exactOptional(),
          })
          .exactOptional(),
        tags: z.array(z.any()).exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
        downpayment_request: z
          .object({
            amount: z
              .int()
              .meta({ description: 'Use downpayment request value for fix downpayment' })
              .exactOptional(),
            percent: z
              .int()
              .meta({ description: 'Use downpayment request in percent for variable downpayment' })
              .exactOptional(),
          })
          .exactOptional(),
        commercialvalidity_deadline: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        number_from_other_software: z.string().exactOptional(),
      }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(QuoteSchema) }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesBatch: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesDownload: t.procedure
    .input(
      z.object({
        appId: z.int(),
        ids: z.array(z.int()),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesFresh: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesInvoice: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesNextnumber: t.procedure
    .input(
      z.object({ appId: z.int(), written_at: z.iso.datetime({ offset: true }).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesStatistics: t.procedure
    .input(
      z.object({
        appId: z.int(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(QuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        contact_infos: z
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
            id: z.int().exactOptional(),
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
              .meta({ description: 'Customer name obtained from customer object or set manually' })
              .exactOptional(),
            type: z.enum(['organization', 'person']).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        third_account: z
          .object({
            address: z
              .string()
              .nullable()
              .meta({
                description:
                  'Third account addresss (street number and address) obtained from customer object or set manually',
              })
              .exactOptional(),
            id: z.int().exactOptional(),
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
          .nullable()
          .exactOptional(),
        title: z.string().exactOptional(),
        content: z.array(SalesLineSchema).exactOptional(),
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
            amount: z.int().exactOptional(),
            name: z.string().exactOptional(),
            percent: z.int().exactOptional(),
          })
          .exactOptional(),
        currency: z.string().exactOptional(),
        legal_notice: z.string().exactOptional(),
        bank_details_id: z.int().nullable().exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().exactOptional(),
            exempted: z.boolean().exactOptional(),
            reason: z.string().exactOptional(),
          })
          .exactOptional(),
        tags: z.array(z.any()).exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
        downpayment_request: z
          .object({
            amount: z
              .int()
              .meta({ description: 'Use downpayment request value for fix downpayment' })
              .exactOptional(),
            percent: z
              .int()
              .meta({ description: 'Use downpayment request in percent for variable downpayment' })
              .exactOptional(),
          })
          .exactOptional(),
        commercialvalidity_deadline: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file: z.file().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file_id: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdDownpayment: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), percent: z.int() }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdDuplicate: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdFinalize: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdInvoice: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdPdf: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdPreviewJpg: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdSituationInvoice: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), progress: z.int() }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdTag: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), tag: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesIdTag: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), tag: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdUpdatestatus: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        status: z
          .enum(['waiting', 'goodforagreement', 'refused', 'transformed', 'deleted'])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdYousignPreviewJpg: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        template: z.enum(['delivery', 'command']).nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReconcile: t.procedure
    .input(
      z.object({
        appId: z.int(),
        replace_all: z.boolean().default(false).exactOptional(),
        type: z.enum(['transaction', 'sales', 'purchase']),
        id: z.int(),
        movements: z
          .object({
            amount: z.int().meta({ description: 'Payment amount in cents' }).exactOptional(),
            id: z
              .int()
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
              .array(z.array(z.string()).meta({ description: '[property, comparator, value]' }))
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
    .output(PaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdReconcile: t.procedure
    .input(
      z.object({ appId: z.int(), type: z.enum(['transaction', 'sales', 'purchase']), id: z.int() }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReconcileBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(ReconciliationSchema) }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoices: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RecurringInvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoices: t.procedure
    .input(
      z.object({
        appId: z.int(),
        contact_infos: z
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
            id: z.int().exactOptional(),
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
              .meta({ description: 'Customer name obtained from customer object or set manually' })
              .exactOptional(),
            type: z.enum(['organization', 'person']).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        content: z.array(SalesLineSchema).nullable().exactOptional(),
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
        bank_details_id: z.int().nullable().exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().nullable().exactOptional(),
            exempted: z.boolean().exactOptional(),
            reason: z.string().nullable().exactOptional(),
          })
          .exactOptional(),
        tags: z.array(z.any()).nullable().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
        payment_period: z.int().default(30).exactOptional(),
        next_invoice_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        frequency_count: z.int(),
        frequency_duration: z.enum(['day', 'week', 'month', 'trimester', 'semester', 'year']),
        discount: z.int().exactOptional(),
        discount_mode: z.literal('percent').nullable().exactOptional(),
        discount_start_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        discount_end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        details: z.string().nullable().exactOptional(),
        orders_plan: z
          .array(
            z.object({
              end_at: z.iso.datetime({ offset: true }).exactOptional(),
              model: z.int().exactOptional(),
            }),
          )
          .nullable()
          .exactOptional(),
      }),
    )
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoicesBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(RecurringInvoiceSchema) }))
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRecurringinvoicesBatch: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesPeriods: t.procedure
    .input(
      z.object({
        appId: z.int(),
        date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(RecurringInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoicesId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        contact_infos: z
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
            id: z.int().exactOptional(),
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
              .meta({ description: 'Customer name obtained from customer object or set manually' })
              .exactOptional(),
            type: z.enum(['organization', 'person']).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        content: z.array(SalesLineSchema).nullable().exactOptional(),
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
        bank_details_id: z.int().nullable().exactOptional(),
        vat_exemption: z
          .object({
            article: z.string().nullable().exactOptional(),
            exempted: z.boolean().exactOptional(),
            reason: z.string().nullable().exactOptional(),
          })
          .exactOptional(),
        tags: z.array(z.any()).nullable().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
        payment_period: z.int().default(30).exactOptional(),
        next_invoice_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        frequency_count: z.int().exactOptional(),
        frequency_duration: z
          .enum(['day', 'week', 'month', 'trimester', 'semester', 'year'])
          .exactOptional(),
        discount: z.int().exactOptional(),
        discount_mode: z.literal('percent').nullable().exactOptional(),
        discount_start_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        discount_end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        details: z.string().nullable().exactOptional(),
        orders_plan: z
          .array(
            z.object({
              end_at: z.iso.datetime({ offset: true }).exactOptional(),
              model: z.int().exactOptional(),
            }),
          )
          .nullable()
          .exactOptional(),
      }),
    )
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRecurringinvoicesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesIdPlan: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), until: z.iso.datetime({ offset: true }) }))
    .output(z.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRelationships: t.procedure
    .input(
      z.object({
        appId: z.int(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRelationshipsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(RelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRelationshipsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        is_customer: z.boolean().exactOptional(),
        is_supplier: z.boolean().exactOptional(),
        is_prospect: z.boolean().exactOptional(),
        importance_level: z.int().exactOptional(),
        rating: z.int().exactOptional(),
        balance_initial_amount: z.int().exactOptional(),
        is_notifying: z.boolean().exactOptional(),
        note: z.string().exactOptional(),
        reference: z.string().nullable().exactOptional(),
        tags: z.string().nullable().exactOptional(),
        discount: z.string().nullable().exactOptional(),
        details: z.string().nullable().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
      }),
    )
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRelationshipsIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file: z.file().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRelationshipsIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file_id: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReset: t.procedure.input(z.object({ appId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdRules: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRules: t.procedure
    .input(
      z.object({
        appId: z.int(),
        conditions: z
          .array(z.array(z.string()).meta({ description: '[property, comparator, value]' }))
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
        priority: z.int().exactOptional(),
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRulesExecuteOn: t.procedure
    .input(
      z.object({
        appId: z.int(),
        model: z
          .string()
          .meta({ examples: ['transaction'] })
          .exactOptional(),
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRulesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRulesId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        conditions: z
          .array(z.array(z.string()).meta({ description: '[property, comparator, value]' }))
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
        priority: z.int().exactOptional(),
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRulesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSalesdocumentmodels: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SalesDocumentModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSalesdocumentmodels: t.procedure
    .input(
      z.object({
        appId: z.int(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        content: z.array(SalesLineSchema).exactOptional(),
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
    .output(SalesDocumentModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(SalesDocumentModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        content: z.array(SalesLineSchema).exactOptional(),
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
    .output(SalesDocumentModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandates: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SEPAMandateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandates: t.procedure
    .input(
      z.object({
        appId: z.int(),
        customer_organization_id: z.int().exactOptional(),
        customer_person_id: z.int().exactOptional(),
        old_mandate_id: z.int().exactOptional(),
        mandate_id: z.string(),
        signed_at: z.iso.datetime({ offset: true }),
        electronic_signature: z.string().exactOptional(),
        customer_name: z.string().exactOptional(),
        iban: z.string(),
        bic: z.string(),
        is_first: z.boolean().exactOptional(),
      }),
    )
    .output(SEPAMandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesCredittransfer: t.procedure
    .input(z.object({ appId: z.int(), ids: z.array(z.int()) }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesCredittransfer: t.procedure
    .input(
      z.object({
        appId: z.int(),
        ids: z.array(z.int()),
        amounts: z.array(z.int()).exactOptional(),
        debtor_name: z.string().exactOptional(),
        debtor_iban: z.string().exactOptional(),
        debtor_bic: z.string().exactOptional(),
        btchBookg: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesDirectdebit: t.procedure
    .input(z.object({ appId: z.int(), invoices_ids: z.array(z.int()) }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesDirectdebit: t.procedure
    .input(
      z.object({
        appId: z.int(),
        invoices_ids: z.array(z.int()),
        amounts: z.array(z.int()).exactOptional(),
        creditor_name: z.string().exactOptional(),
        creditor_iban: z.string().exactOptional(),
        creditor_bic: z.string().exactOptional(),
        creditor_ics: z.string().exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(SEPAMandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        customer_organization_id: z.int().exactOptional(),
        customer_person_id: z.int().exactOptional(),
        old_mandate_id: z.int().exactOptional(),
        mandate_id: z.string().exactOptional(),
        signed_at: z.iso.datetime({ offset: true }).exactOptional(),
        electronic_signature: z.string().exactOptional(),
        customer_name: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        bic: z.string().exactOptional(),
        is_first: z.boolean().exactOptional(),
      }),
    )
    .output(SEPAMandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSepamandatesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdServicesStripeWebhook: t.procedure.input(z.object({ appId: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppsAppIdServicesStripeWebhook: t.procedure
    .input(z.object({ appId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdServicesYousignWebhook: t.procedure
    .input(z.object({ appId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSettings: t.procedure
    .input(z.object({ appId: z.int(), key: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSettings: t.procedure
    .input(
      z.object({
        appId: z.int(),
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
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSignature: t.procedure
    .input(
      z.object({
        appId: z.int(),
        documentId: z.int(),
        email: z.string(),
        firstname: z.string(),
        lastname: z.string(),
        phone: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsChartsType: t.procedure
    .input(
      z.object({
        appId: z.int(),
        type: z.string(),
        count: z.int().exactOptional(),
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
          .array(z.array(z.string()).meta({ description: '[object_property, calcul]' }))
          .exactOptional(),
        object_date_property: z.string().exactOptional(),
        group_by: z.array(z.string()).exactOptional(),
        group_by_object_name: z.string().exactOptional(),
        exclude_keys: z.array(z.int()).exactOptional(),
        search: z.string().exactOptional(),
        filters: z.object({}).exactOptional(),
        show_details: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsTimetablePurchases: t.procedure
    .input(
      z.object({
        appId: z.int(),
        detailed: z.boolean().default(false).exactOptional(),
        groups: z
          .array(
            z
              .array(z.int())
              .meta({
                description:
                  'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
              }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsTimetableSales: t.procedure
    .input(
      z.object({
        appId: z.int(),
        detailed: z.boolean().default(false).exactOptional(),
        groups: z
          .array(
            z
              .array(z.int())
              .meta({
                description:
                  'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
              }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsVat: t.procedure
    .input(
      z.object({
        appId: z.int(),
        detailed: z.boolean().default(false).exactOptional(),
        start_at: z.iso.datetime({ offset: true }).default('now').exactOptional(),
        period: z.enum(['monthly', 'quarterly', 'half-yearly', 'yearly']).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionAnchordate: t.procedure
    .input(z.object({ appId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionCheckoutAddSource: t.procedure
    .input(z.object({ appId: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionCoupon: t.procedure
    .input(z.object({ appId: z.int(), code: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionExtendTrial: t.procedure
    .input(z.object({ appId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionExtraStripePlan: t.procedure
    .input(z.object({ appId: z.int(), stripe_plan: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionPayAll: t.procedure.input(z.object({ appId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdSubscriptionPlan: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(
      z.object({
        extras: z.array(z.string()).exactOptional(),
        plans: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSubscriptionPlan: t.procedure.input(z.object({ appId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdSubscriptionPlans: t.procedure
    .input(z.object({ appId: z.int() }))
    .output(
      z.object({
        extras: z.array(z.string()).exactOptional(),
        plans: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlansStripePlan: t.procedure
    .input(
      z.object({
        appId: z.int(),
        stripe_plan: z.string(),
        stripe_coupon: z.string().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionPlansStripePlan: t.procedure
    .input(
      z.object({
        appId: z.int(),
        stripe_plan: z.string(),
        stripe_source: z.string().nullable().exactOptional(),
        stripe_coupon: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlansStripePlanCheckout: t.procedure
    .input(
      z.object({
        appId: z.int(),
        stripe_plan: z.string(),
        stripe_coupon: z.string().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionSource: t.procedure
    .input(z.object({ appId: z.int(), stripe_source: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSubscriptionSource: t.procedure
    .input(z.object({ appId: z.int(), stripe_source: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionSourceDefault: t.procedure
    .input(z.object({ appId: z.int(), stripe_source: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTags: t.procedure
    .input(
      z.object({
        appId: z.int(),
        object: z.enum(['invoice', 'quote', 'purchase', 'product']).exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplates: t.procedure.input(z.object({ appId: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppsAppIdTemplates: t.procedure.input(z.object({ appId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppsAppIdTemplatesBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(z.any()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplatesDefault: t.procedure.input(z.object({ appId: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdTemplatesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTemplatesId: t.procedure
    .input(z.object({ appId: z.int(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTransactions: t.procedure
    .input(
      z.object({
        appId: z.int(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(10).exactOptional(),
        search: z.string().exactOptional(),
        filters: z
          .array(
            z.object({
              comparator: z
                .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
                .exactOptional(),
              name: z.string().exactOptional(),
              value: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        order: z
          .array(
            z.object({
              direction: z.enum(['asc', 'desc']).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactions: t.procedure
    .input(
      z.object({
        appId: z.int(),
        contact_organization_id: z.int().exactOptional(),
        contact_person_id: z.int().exactOptional(),
        account_id: z.int().exactOptional(),
        cashflow_source_id: z.int(),
        contact_name: z.string().exactOptional(),
        amount: z.int(),
        method: z
          .enum(['check', 'transfer', 'cash', 'creditcard', 'automatic_debit', 'creditnote'])
          .exactOptional(),
        received_at: z.iso.datetime({ offset: true }),
        label: z.string().exactOptional(),
        details: z.string().exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsBatch: t.procedure
    .input(z.object({ appId: z.int(), data: z.array(TransactionSchema) }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTransactionsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsId: t.procedure
    .input(
      z.object({
        appId: z.int(),
        id: z.int(),
        contact_organization_id: z.int().exactOptional(),
        contact_person_id: z.int().exactOptional(),
        account_id: z.int().exactOptional(),
        cashflow_source_id: z.int().exactOptional(),
        contact_name: z.string().exactOptional(),
        amount: z.int().exactOptional(),
        method: z
          .enum(['check', 'transfer', 'cash', 'creditcard', 'automatic_debit', 'creditnote'])
          .exactOptional(),
        received_at: z.iso.datetime({ offset: true }).exactOptional(),
        label: z.string().exactOptional(),
        details: z.string().exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdTransactionsId: t.procedure
    .input(z.object({ appId: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file: z.file().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdTransactionsIdAttach: t.procedure
    .input(z.object({ appId: z.int(), id: z.int(), file_id: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafAuth: t.procedure
    .input(z.object({ appId: z.int(), client_id: z.string(), client_secret: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdUrssafPayment: t.procedure
    .input(z.object({ appId: z.int(), invoices_ids: z.array(z.int()) }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafPayment: t.procedure.input(z.object({ appId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdUrssafPreview: t.procedure
    .input(
      z.object({
        appId: z.int(),
        type: z.enum(['invoice', 'quote', 'contact']),
        ids: z.array(z.int()),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafRegisterCustomer: t.procedure
    .input(z.object({ appId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

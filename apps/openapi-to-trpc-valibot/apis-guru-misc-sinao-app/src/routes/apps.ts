import { initTRPC, TRPCError } from '@trpc/server'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(AppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure
    .input(v.object({ organization_name: v.pipe(v.string(), v.regex(/\/^.*[a-z]+.*$\/i/)) }))
    .output(AppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAccessInviteAccessToken: t.procedure
    .input(v.object({ accessToken: v.string() }))
    .output(AccessInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAccessInviteAccessToken: t.procedure
    .input(v.object({ accessToken: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAccessInviteAccessTokenRegister: t.procedure
    .input(
      v.object({
        accessToken: v.string(),
        password: v.string(),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        cgu: v.boolean(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppId: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccess: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(PolicyProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessInvite: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(AccessInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccessInvite: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        email: v.string(),
        policy_profile_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        civility: v.optional(v.string()),
        password: v.optional(v.string()),
      }),
    )
    .output(AccessInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccessInviteId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessProfiles: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PolicyProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessUserId: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), userId: v.string() }))
    .output(PolicyProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccessUserId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        userId: v.string(),
        policy_profile_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
    )
    .output(PolicyProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccessUserId: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), userId: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountcategories: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(AccountCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountcategories: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(AccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountcategoriesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(AccountCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountcategoriesId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(AccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccountcategoriesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountingEntries: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccounts: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccounts: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        journalcode: v.optional(v.string()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        keywords: v.optional(v.string()),
        accounting_number: v.optional(v.string()),
        is_cashflow: v.optional(v.boolean()),
        is_sales: v.optional(v.boolean()),
        is_purchase: v.optional(v.boolean()),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountsBatch: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(AccountSchema) }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        journalcode: v.optional(v.string()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        keywords: v.optional(v.string()),
        accounting_number: v.optional(v.string()),
        is_cashflow: v.optional(v.boolean()),
        is_sales: v.optional(v.boolean()),
        is_purchase: v.optional(v.boolean()),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccountsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdApikeys: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdApikeys: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        name: v.string(),
        api_partner_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdApikeysId: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdApipartners: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachments: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsAppIdAttachments: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAttachments: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        type: v.picklist(['none', 'purchase', 'invoice', 'quote', 'transaction', 'relationship']),
        attachable_id: v.optional(v.pipe(v.number(), v.integer())),
        file: v.optional(v.file()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsDownload: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), ids: v.string(), type: v.literal('sap') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsSapDownload: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), ids: v.string(), type: v.literal('sap') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAttachmentsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsIdPdf: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        random: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBankdetails: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(BankDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBankdetails: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        iban: v.optional(v.string()),
        bic: v.optional(v.string()),
      }),
    )
    .output(BankDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBankdetailsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(BankDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBankdetailsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        iban: v.optional(v.string()),
        bic: v.optional(v.string()),
      }),
    )
    .output(BankDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBankdetailsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanks: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBanks: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        item_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksConnect: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ url: v.pipe(v.string(), v.url()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBanksSynchronize: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.optional(v.pipe(v.number(), v.integer())),
        is_incremential: v.optional(v.boolean()),
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelEdit: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(v.partial(v.object({ url: v.pipe(v.string(), v.url()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelSync: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(v.partial(v.object({ url: v.pipe(v.string(), v.url()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelValidate: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(v.partial(v.object({ url: v.pipe(v.string(), v.url()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBanksIdSelectAccounts: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        bank_account_ids: v.optional(v.nullable(v.array(v.pipe(v.number(), v.integer())))),
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdCashflowsources: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(CashflowSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdCashflowsources: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        identifiant: v.optional(v.string()),
        type: v.optional(v.picklist(['bank', 'cashdesk', 'waiting'])),
        balance_amount: v.optional(v.pipe(v.number(), v.integer())),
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
        parent_cashflow_source_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdCashflowsourcesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(CashflowSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdCashflowsourcesId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        identifiant: v.optional(v.string()),
        type: v.optional(v.picklist(['bank', 'cashdesk', 'waiting'])),
        balance_amount: v.optional(v.pipe(v.number(), v.integer())),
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
        parent_cashflow_source_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdCashflowsourcesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdContactsMerge: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        contacts: v.nullable(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                type: v.picklist(['organization', 'person']),
              }),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEmailBatch: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        from: v.optional(v.pipe(v.string(), v.email())),
        messages: v.optional(
          v.array(
            v.partial(
              v.object({
                content: v.string(),
                documents: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.number(), v.integer()),
                      type: v.picklist(['invoice', 'quote', 'attachment']),
                    }),
                  ),
                ),
                recipients: v.array(v.pipe(v.string(), v.email())),
                recipients_bcc: v.array(v.pipe(v.string(), v.email())),
                recipients_cc: v.array(v.pipe(v.string(), v.email())),
                title: v.string(),
              }),
            ),
          ),
        ),
        need_copy_bcc: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEmailDocument: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        from: v.optional(v.pipe(v.string(), v.email())),
        recipients: v.array(v.pipe(v.string(), v.email())),
        recipients_cc: v.optional(v.array(v.pipe(v.string(), v.email()))),
        recipients_bcc: v.optional(v.array(v.pipe(v.string(), v.email()))),
        title: v.optional(v.string()),
        body: v.optional(v.string()),
        documents: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              type: v.picklist(['invoice', 'quote', 'attachment']),
            }),
          ),
        ),
        need_copy_bcc: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdEstablishmentsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(EstablishmentIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEstablishmentsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        phones: v.optional(v.array(v.string())),
        emails: v.optional(v.array(v.string())),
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
              latitude: v.pipe(v.number(), v.integer()),
              locality: v.string(),
              longitude: v.pipe(v.number(), v.integer()),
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
    .output(EstablishmentIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdEstablishmentsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExports: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(ExportEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdExports: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(ExportEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsAcdCompta: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ uuid: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdExportsAcdCompta: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        login: v.string(),
        password: v.string(),
        base: v.pipe(v.string(), v.regex(/\/^3[A-Z]{3,}$\/i/)),
        cnx: v.string(),
      }),
    )
    .output(v.partial(v.object({ uuid: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsDownload: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        format: v.optional(v.picklist(['universal', 'quadra', 'fiducial', 'acd'])),
        export_entities_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
        since_last: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsMonths: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(v.array(ExportEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdExportsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoices: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoices: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        contact_infos: v.optional(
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
                id: v.pipe(v.number(), v.integer()),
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
        third_account: v.optional(
          v.nullable(
            v.partial(
              v.object({
                address: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Third account addresss (street number and address) obtained from customer object or set manually',
                  ),
                ),
                id: v.pipe(v.number(), v.integer()),
                location: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  ),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description('Third account name obtained from customer object or set manually'),
                ),
                type: v.picklist(['organization', 'person']),
              }),
            ),
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        content: v.optional(v.array(SalesLineSchema)),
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
              amount: v.pipe(v.number(), v.integer()),
              name: v.string(),
              percent: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.nullable(v.string())),
        bank_details_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.nullable(v.string()),
              exempted: v.pipe(v.boolean(), v.description('specify if exempted or not')),
              reason: v.pipe(
                v.nullable(v.string()),
                v.description('example : micro for microentrepreneur'),
              ),
            }),
          ),
        ),
        tags: v.optional(v.nullable(v.array(v.any()))),
        metadata: v.optional(v.nullable(v.array(v.any()))),
        downpayments: v.optional(v.nullable(v.array(v.pipe(v.number(), v.integer())))),
        downpayment_cash: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        avoid_of: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
        payment_period: v.optional(v.nullable(v.pipe(v.number(), v.integer())), 30),
        payment_methods: v.optional(v.string(), 'virement bancaire, chèque'),
        number_from_other_software: v.optional(v.string()),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesBatch: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(InvoiceSchema) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesBatch: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesDownload: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesFresh: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesNextnumber: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        written_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesStatistics: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        search: v.optional(v.string()),
        filters: v.optional(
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
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        contact_infos: v.optional(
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
                id: v.pipe(v.number(), v.integer()),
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
        third_account: v.optional(
          v.nullable(
            v.partial(
              v.object({
                address: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Third account addresss (street number and address) obtained from customer object or set manually',
                  ),
                ),
                id: v.pipe(v.number(), v.integer()),
                location: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  ),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description('Third account name obtained from customer object or set manually'),
                ),
                type: v.picklist(['organization', 'person']),
              }),
            ),
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        content: v.optional(v.array(SalesLineSchema)),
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
              amount: v.pipe(v.number(), v.integer()),
              name: v.string(),
              percent: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.nullable(v.string())),
        bank_details_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.nullable(v.string()),
              exempted: v.pipe(v.boolean(), v.description('specify if exempted or not')),
              reason: v.pipe(
                v.nullable(v.string()),
                v.description('example : micro for microentrepreneur'),
              ),
            }),
          ),
        ),
        tags: v.optional(v.nullable(v.array(v.any()))),
        metadata: v.optional(v.nullable(v.array(v.any()))),
        downpayments: v.optional(v.nullable(v.array(v.pipe(v.number(), v.integer())))),
        downpayment_cash: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        avoid_of: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
        payment_period: v.optional(v.nullable(v.pipe(v.number(), v.integer())), 30),
        payment_methods: v.optional(v.string(), 'virement bancaire, chèque'),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file: v.optional(v.file()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdAvoid: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdDuplicate: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdFinalize: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        force_date: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesIdPdf: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesIdPreviewJpg: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        template: v.optional(v.nullable(v.string())),
        disable_cache: v.optional(v.nullable(v.boolean())),
        base64: v.optional(v.nullable(v.boolean())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdTag: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        tag: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesIdTag: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        tag: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdUpdatestatus: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        status: v.optional(v.picklist(['draft', 'final', 'paid'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdLogsAutoreconcile: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdLogsAutoreconcile: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdLogsAutoreconcile: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganization: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(v.array(SinaoOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganization: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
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
        capital: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SinaoOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizations: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(ContactOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizations: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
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
        capital: v.optional(v.pipe(v.number(), v.integer())),
        metadata: v.optional(v.nullable(v.array(v.any()))),
      }),
    )
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizationsBatch: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        data: v.array(ContactOrganizationSchema),
      }),
    )
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizationsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ContactOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizationsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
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
        capital: v.optional(v.pipe(v.number(), v.integer())),
        metadata: v.optional(v.nullable(v.array(v.any()))),
      }),
    )
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdOrganizationsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizationsIdRestore: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ContactOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPayments: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(PaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPaymentsRecipeBook: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPaymentsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPaymentsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersons: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(ContactPersonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersons: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        civility: v.optional(v.string()),
        lastname: v.string(),
        firstname: v.optional(v.string()),
        picture: v.optional(v.union([v.string(), v.pipe(v.string(), v.url())])),
        metadata: v.optional(v.nullable(v.array(v.any()))),
      }),
    )
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersonsBatch: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(ContactPersonSchema) }))
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersonsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ContactPersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersonsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        civility: v.optional(v.nullable(v.string())),
        lastname: v.optional(v.string()),
        firstname: v.optional(v.string()),
        picture: v.optional(v.union([v.string(), v.pipe(v.string(), v.url())])),
        metadata: v.optional(v.nullable(v.array(v.any()))),
      }),
    )
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPersonsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersonsIdRestore: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ContactPersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPing: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductcategory: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(ProductCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductcategory: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        name: v.string(),
        image: v.optional(v.union([v.file(), v.pipe(v.string(), v.url())])),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ProductCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductcategoryId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ProductCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductcategoryId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        image: v.optional(v.union([v.file(), v.pipe(v.string(), v.url())])),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ProductCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductcategoryId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProducts: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProducts: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        name: v.string(),
        amount: v.optional(v.pipe(v.number(), v.integer())),
        amount_accurately: v.optional(v.pipe(v.number(), v.integer())),
        vat_percent: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        image: v.optional(v.union([v.file(), v.pipe(v.string(), v.url())])),
        lifetime: v.optional(v.pipe(v.number(), v.integer())),
        description: v.optional(v.string()),
        type: v.optional(v.picklist(['product', 'service'])),
        quantity_name: v.optional(v.string()),
        reference: v.optional(v.string()),
        account_id: v.optional(v.string()),
        tags: v.optional(v.array(v.any())),
        category_id: v.optional(v.pipe(v.number(), v.integer())),
        metadata: v.optional(v.nullable(v.array(v.any()))),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsBatch: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(ProductSchema) }))
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer())),
        amount_accurately: v.optional(v.pipe(v.number(), v.integer())),
        vat_percent: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        image: v.optional(v.union([v.file(), v.pipe(v.string(), v.url())])),
        lifetime: v.optional(v.pipe(v.number(), v.integer())),
        description: v.optional(v.string()),
        type: v.optional(v.picklist(['product', 'service'])),
        quantity_name: v.optional(v.string()),
        reference: v.optional(v.string()),
        account_id: v.optional(v.string()),
        tags: v.optional(v.array(v.any())),
        category_id: v.optional(v.pipe(v.number(), v.integer())),
        metadata: v.optional(v.nullable(v.array(v.any()))),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file: v.optional(v.file()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductsIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductstocks: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(ProductStockSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocks: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        product_id: v.pipe(v.number(), v.integer()),
        purchase_id: v.optional(v.pipe(v.number(), v.integer())),
        quantity: v.optional(v.pipe(v.number(), v.integer())),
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
        cost_amount: v.optional(v.pipe(v.number(), v.integer())),
        use_duration: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductstocksId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ProductStockSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        purchase_id: v.optional(v.pipe(v.number(), v.integer())),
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
        cost_amount: v.optional(v.pipe(v.number(), v.integer())),
        use_duration: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductstocksId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdDestruct: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        quantity: v.optional(v.pipe(v.number(), v.integer())),
        comment: v.optional(v.string()),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdRentalBack: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        quantity: v.pipe(v.number(), v.integer()),
        current_return_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'now',
        ),
        use_duration: v.optional(v.pipe(v.number(), v.integer()), 0),
        comment: v.optional(v.string()),
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdRentalExit: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        quantity: v.optional(v.pipe(v.number(), v.integer())),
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
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchases: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
        expand: v.optional(v.array(v.picklist(['account', 'supplier', 'balance']))),
      }),
    )
    .output(v.array(PurchaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchases: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        invoice: v.optional(v.file()),
        account_id: v.optional(v.pipe(v.number(), v.integer())),
        supplier_organization_id: v.optional(v.pipe(v.number(), v.integer())),
        title: v.optional(v.string()),
        supplier_name: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer())),
        amount_tax: v.optional(v.pipe(v.number(), v.integer())),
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
        comment: v.optional(v.pipe(v.number(), v.integer())),
        tags: v.optional(v.array(v.any())),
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
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesBatch: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(PurchaseSchema) }))
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesBatch: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesDownload: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesStatistics: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        search: v.optional(v.string()),
        filters: v.optional(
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
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(PurchaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        account_id: v.optional(v.pipe(v.number(), v.integer())),
        supplier_organization_id: v.optional(v.pipe(v.number(), v.integer())),
        title: v.optional(v.string()),
        supplier_name: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer())),
        amount_tax: v.optional(v.pipe(v.number(), v.integer())),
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
        comment: v.optional(v.pipe(v.number(), v.integer())),
        tags: v.optional(v.array(v.any())),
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
          v.array(
            v.partial(
              v.object({
                account_id: v.pipe(v.number(), v.integer()),
                amount: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        ),
      }),
    )
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file: v.optional(v.file()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdOriginal: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdPreviewJpg: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdTag: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        tag: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesIdTag: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        tag: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdThumbnailJpg: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdUpdatestatus: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        status: v.optional(v.picklist(['completed', 'paid'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotes: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(QuoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotes: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        contact_infos: v.optional(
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
                id: v.pipe(v.number(), v.integer()),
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
        third_account: v.optional(
          v.nullable(
            v.partial(
              v.object({
                address: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Third account addresss (street number and address) obtained from customer object or set manually',
                  ),
                ),
                id: v.pipe(v.number(), v.integer()),
                location: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  ),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description('Third account name obtained from customer object or set manually'),
                ),
                type: v.picklist(['organization', 'person']),
              }),
            ),
          ),
        ),
        title: v.optional(v.string()),
        content: v.optional(v.array(SalesLineSchema)),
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
              amount: v.pipe(v.number(), v.integer()),
              name: v.string(),
              percent: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.string()),
        bank_details_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vat_exemption: v.optional(
          v.partial(v.object({ article: v.string(), exempted: v.boolean(), reason: v.string() })),
        ),
        tags: v.optional(v.array(v.any())),
        metadata: v.optional(v.nullable(v.array(v.any()))),
        downpayment_request: v.optional(
          v.partial(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Use downpayment request value for fix downpayment'),
              ),
              percent: v.pipe(
                v.pipe(v.number(), v.integer()),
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
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesBatch: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(QuoteSchema) }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesBatch: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesDownload: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesFresh: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesInvoice: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesNextnumber: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        written_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesStatistics: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        search: v.optional(v.string()),
        filters: v.optional(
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
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(QuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        contact_infos: v.optional(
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
                id: v.pipe(v.number(), v.integer()),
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
        third_account: v.optional(
          v.nullable(
            v.partial(
              v.object({
                address: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Third account addresss (street number and address) obtained from customer object or set manually',
                  ),
                ),
                id: v.pipe(v.number(), v.integer()),
                location: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  ),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description('Third account name obtained from customer object or set manually'),
                ),
                type: v.picklist(['organization', 'person']),
              }),
            ),
          ),
        ),
        title: v.optional(v.string()),
        content: v.optional(v.array(SalesLineSchema)),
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
              amount: v.pipe(v.number(), v.integer()),
              name: v.string(),
              percent: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        currency: v.optional(v.string()),
        legal_notice: v.optional(v.string()),
        bank_details_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vat_exemption: v.optional(
          v.partial(v.object({ article: v.string(), exempted: v.boolean(), reason: v.string() })),
        ),
        tags: v.optional(v.array(v.any())),
        metadata: v.optional(v.nullable(v.array(v.any()))),
        downpayment_request: v.optional(
          v.partial(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Use downpayment request value for fix downpayment'),
              ),
              percent: v.pipe(
                v.pipe(v.number(), v.integer()),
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
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file: v.optional(v.file()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdDownpayment: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        percent: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdDuplicate: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdFinalize: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdInvoice: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdPdf: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdPreviewJpg: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdSituationInvoice: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        progress: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdTag: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        tag: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesIdTag: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        tag: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdUpdatestatus: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist(['waiting', 'goodforagreement', 'refused', 'transformed', 'deleted']),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdYousignPreviewJpg: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        template: v.optional(v.nullable(v.picklist(['delivery', 'command']))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReconcile: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        replace_all: v.optional(v.boolean(), false),
        type: v.picklist(['transaction', 'sales', 'purchase']),
        id: v.pipe(v.number(), v.integer()),
        movements: v.pipe(
          v.partial(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Payment amount in cents'),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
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
                v.array(
                  v.pipe(v.array(v.string()), v.description('[property, comparator, value]')),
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
    .output(PaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdReconcile: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        type: v.picklist(['transaction', 'sales', 'purchase']),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReconcileBatch: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(ReconciliationSchema) }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoices: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(RecurringInvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoices: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        contact_infos: v.optional(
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
                id: v.pipe(v.number(), v.integer()),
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
        title: v.optional(v.nullable(v.string())),
        content: v.optional(v.nullable(v.array(SalesLineSchema))),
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
        bank_details_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.nullable(v.string()),
              exempted: v.boolean(),
              reason: v.nullable(v.string()),
            }),
          ),
        ),
        tags: v.optional(v.nullable(v.array(v.any()))),
        metadata: v.optional(v.nullable(v.array(v.any()))),
        payment_period: v.optional(v.pipe(v.number(), v.integer()), 30),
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
        frequency_count: v.pipe(v.number(), v.integer()),
        frequency_duration: v.picklist(['day', 'week', 'month', 'trimester', 'semester', 'year']),
        discount: v.optional(v.pipe(v.number(), v.integer())),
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
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  end_at: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  model: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoicesBatch: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(RecurringInvoiceSchema) }),
    )
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRecurringinvoicesBatch: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesPeriods: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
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
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(RecurringInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoicesId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        contact_infos: v.optional(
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
                id: v.pipe(v.number(), v.integer()),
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
        title: v.optional(v.nullable(v.string())),
        content: v.optional(v.nullable(v.array(SalesLineSchema))),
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
        bank_details_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vat_exemption: v.optional(
          v.partial(
            v.object({
              article: v.nullable(v.string()),
              exempted: v.boolean(),
              reason: v.nullable(v.string()),
            }),
          ),
        ),
        tags: v.optional(v.nullable(v.array(v.any()))),
        metadata: v.optional(v.nullable(v.array(v.any()))),
        payment_period: v.optional(v.pipe(v.number(), v.integer()), 30),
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
        frequency_count: v.optional(v.pipe(v.number(), v.integer())),
        frequency_duration: v.optional(
          v.picklist(['day', 'week', 'month', 'trimester', 'semester', 'year']),
        ),
        discount: v.optional(v.pipe(v.number(), v.integer())),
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
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  end_at: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  model: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRecurringinvoicesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesIdPlan: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(v.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRelationships: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(RelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRelationshipsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(RelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRelationshipsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        is_customer: v.optional(v.boolean()),
        is_supplier: v.optional(v.boolean()),
        is_prospect: v.optional(v.boolean()),
        importance_level: v.optional(v.pipe(v.number(), v.integer())),
        rating: v.optional(v.pipe(v.number(), v.integer())),
        balance_initial_amount: v.optional(v.pipe(v.number(), v.integer())),
        is_notifying: v.optional(v.boolean()),
        note: v.optional(v.string()),
        reference: v.optional(v.nullable(v.string())),
        tags: v.optional(v.nullable(v.string())),
        discount: v.optional(v.nullable(v.string())),
        details: v.optional(v.nullable(v.string())),
        metadata: v.optional(v.nullable(v.array(v.any()))),
      }),
    )
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRelationshipsIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file: v.optional(v.file()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRelationshipsIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReset: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRules: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(RuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRules: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        conditions: v.optional(
          v.pipe(
            v.array(v.pipe(v.array(v.string()), v.description('[property, comparator, value]'))),
            v.description('[ [property, comparator, value], ... ]'),
          ),
        ),
        on_event: v.optional(v.pipe(v.string(), v.metadata({ examples: ['transaction.created'] }))),
        parameter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['account'] }))),
        value: v.optional(v.pipe(v.string(), v.metadata({ examples: ['64'] }))),
        priority: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRulesExecuteOn: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        model: v.optional(v.pipe(v.string(), v.metadata({ examples: ['transaction'] }))),
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRulesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRulesId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        conditions: v.optional(
          v.pipe(
            v.array(v.pipe(v.array(v.string()), v.description('[property, comparator, value]'))),
            v.description('[ [property, comparator, value], ... ]'),
          ),
        ),
        on_event: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['transaction.creating'] })),
        ),
        parameter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['account'] }))),
        value: v.optional(v.pipe(v.string(), v.metadata({ examples: ['64'] }))),
        priority: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRulesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSalesdocumentmodels: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(SalesDocumentModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSalesdocumentmodels: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        title: v.optional(v.string()),
        content: v.optional(v.array(SalesLineSchema)),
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
    .output(SalesDocumentModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(SalesDocumentModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        title: v.optional(v.string()),
        content: v.optional(v.array(SalesLineSchema)),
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
    .output(SalesDocumentModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandates: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(SEPAMandateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandates: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        customer_organization_id: v.optional(v.pipe(v.number(), v.integer())),
        customer_person_id: v.optional(v.pipe(v.number(), v.integer())),
        old_mandate_id: v.optional(v.pipe(v.number(), v.integer())),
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
        is_first: v.optional(v.boolean()),
      }),
    )
    .output(SEPAMandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesCredittransfer: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesCredittransfer: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        ids: v.array(v.pipe(v.number(), v.integer())),
        amounts: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        debtor_name: v.optional(v.string()),
        debtor_iban: v.optional(v.string()),
        debtor_bic: v.optional(v.string()),
        btchBookg: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesDirectdebit: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        invoices_ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesDirectdebit: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        invoices_ids: v.array(v.pipe(v.number(), v.integer())),
        amounts: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(SEPAMandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        customer_organization_id: v.optional(v.pipe(v.number(), v.integer())),
        customer_person_id: v.optional(v.pipe(v.number(), v.integer())),
        old_mandate_id: v.optional(v.pipe(v.number(), v.integer())),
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
        is_first: v.optional(v.boolean()),
      }),
    )
    .output(SEPAMandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSepamandatesId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdServicesStripeWebhook: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdServicesStripeWebhook: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdServicesYousignWebhook: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSettings: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), key: v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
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
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSignature: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        documentId: v.pipe(v.number(), v.integer()),
        email: v.string(),
        firstname: v.string(),
        lastname: v.string(),
        phone: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsChartsType: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        type: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer())),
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
          v.array(v.pipe(v.array(v.string()), v.description('[object_property, calcul]'))),
        ),
        object_date_property: v.optional(v.string()),
        group_by: v.optional(v.array(v.string())),
        group_by_object_name: v.optional(v.string()),
        exclude_keys: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        search: v.optional(v.string()),
        filters: v.optional(v.object({})),
        show_details: v.optional(v.boolean()),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsTimetablePurchases: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        detailed: v.optional(v.boolean(), false),
        groups: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsTimetableSales: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        detailed: v.optional(v.boolean(), false),
        groups: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsVat: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        detailed: v.optional(v.boolean(), false),
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'now',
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
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionAnchordate: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionCheckoutAddSource: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionCoupon: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), code: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionExtendTrial: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionExtraStripePlan: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), stripe_plan: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionPayAll: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlan: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ extras: v.array(v.string()), plans: v.array(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSubscriptionPlan: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlans: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ extras: v.array(v.string()), plans: v.array(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlansStripePlan: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        stripe_plan: v.string(),
        stripe_coupon: v.optional(v.nullable(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionPlansStripePlan: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        stripe_plan: v.string(),
        stripe_source: v.optional(v.nullable(v.string())),
        stripe_coupon: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlansStripePlanCheckout: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        stripe_plan: v.string(),
        stripe_coupon: v.optional(v.nullable(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionSource: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), stripe_source: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSubscriptionSource: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), stripe_source: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionSourceDefault: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), stripe_source: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTags: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        object: v.optional(v.picklist(['invoice', 'quote', 'purchase', 'product'])),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplates: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTemplates: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTemplatesBatch: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(v.any()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplatesDefault: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplatesId: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTemplatesId: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTransactions: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
        search: v.optional(v.string()),
        filters: v.optional(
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
        order: v.optional(
          v.array(
            v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() })),
          ),
        ),
      }),
    )
    .output(v.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactions: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        contact_organization_id: v.optional(v.pipe(v.number(), v.integer())),
        contact_person_id: v.optional(v.pipe(v.number(), v.integer())),
        account_id: v.optional(v.pipe(v.number(), v.integer())),
        cashflow_source_id: v.pipe(v.number(), v.integer()),
        contact_name: v.optional(v.string()),
        amount: v.pipe(v.number(), v.integer()),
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
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsBatch: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()), data: v.array(TransactionSchema) }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTransactionsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsId: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        contact_organization_id: v.optional(v.pipe(v.number(), v.integer())),
        contact_person_id: v.optional(v.pipe(v.number(), v.integer())),
        account_id: v.optional(v.pipe(v.number(), v.integer())),
        cashflow_source_id: v.optional(v.pipe(v.number(), v.integer())),
        contact_name: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer())),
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
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdTransactionsId: t.procedure
    .input(
      v.object({ appId: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file: v.optional(v.file()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdTransactionsIdAttach: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        file_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafAuth: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        client_id: v.string(),
        client_secret: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdUrssafPayment: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        invoices_ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafPayment: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdUrssafPreview: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.number(), v.integer()),
        type: v.picklist(['invoice', 'quote', 'contact']),
        ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafRegisterCustomer: t.procedure
    .input(v.object({ appId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

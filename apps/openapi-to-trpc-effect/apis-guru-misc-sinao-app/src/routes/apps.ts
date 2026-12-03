import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AppSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_name: Schema.String.check(Schema.isPattern(/\/^.*[a-z]+.*$\/i/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAccessInviteAccessToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccessInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAccessInviteAccessToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAccessInviteAccessTokenRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.String,
          password: Schema.String,
          firstname: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          cgu: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PolicyProfileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccessInvitationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccessInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          email: Schema.String,
          policy_profile_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          firstname: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          civility: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccessInviteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PolicyProfileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), userId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccessUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          userId: Schema.String,
          policy_profile_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccessUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), userId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountcategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountcategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountcategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountcategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccountcategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountingEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          journalcode: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          keywords: Schema.optionalKey(Schema.String),
          accounting_number: Schema.optionalKey(Schema.String),
          is_cashflow: Schema.optionalKey(Schema.Boolean),
          is_sales: Schema.optionalKey(Schema.Boolean),
          is_purchase: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(AccountSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          journalcode: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          keywords: Schema.optionalKey(Schema.String),
          accounting_number: Schema.optionalKey(Schema.String),
          is_cashflow: Schema.optionalKey(Schema.Boolean),
          is_sales: Schema.optionalKey(Schema.Boolean),
          is_purchase: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          api_partner_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdApikeysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdApipartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsAppIdAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          type: Schema.Literals([
            'none',
            'purchase',
            'invoice',
            'quote',
            'transaction',
            'relationship',
          ]),
          attachable_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.String,
          type: Schema.Literal('sap'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsSapDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.String,
          type: Schema.Literal('sap'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsIdPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          random: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBankdetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BankDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBankdetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          iban: Schema.optionalKey(Schema.String),
          bic: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBankdetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBankdetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          iban: Schema.optionalKey(Schema.String),
          bic: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBankdetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBanks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          item_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksConnect: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBanksSynchronize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_incremential: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashflowSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBanksIdSelectAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          bank_account_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashflowSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdCashflowsources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CashflowSourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdCashflowsources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          identifiant: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['bank', 'cashdesk', 'waiting'])),
          balance_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_type: Schema.optionalKey(
            Schema.Literals([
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
          parent_cashflow_source_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashflowSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdCashflowsourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashflowSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdCashflowsourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          identifiant: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['bank', 'cashdesk', 'waiting'])),
          balance_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_type: Schema.optionalKey(
            Schema.Literals([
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
          parent_cashflow_source_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashflowSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdCashflowsourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdContactsMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          contacts: Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEmailBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          messages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                content: Schema.optionalKey(Schema.String),
                documents: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(Schema.Literals(['invoice', 'quote', 'attachment'])),
                    }),
                  ),
                ),
                recipients: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ),
                  ),
                ),
                recipients_bcc: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ),
                  ),
                ),
                recipients_cc: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ),
                  ),
                ),
                title: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          need_copy_bcc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEmailDocument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          recipients: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          recipients_cc: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ),
          ),
          recipients_bcc: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ),
          ),
          title: Schema.optionalKey(Schema.String),
          body: Schema.optionalKey(Schema.String),
          documents: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              type: Schema.optionalKey(Schema.Literals(['invoice', 'quote', 'attachment'])),
            }),
          ),
          need_copy_bcc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdEstablishmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EstablishmentIdentitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEstablishmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          phones: Schema.optionalKey(Schema.Array(Schema.String)),
          emails: Schema.optionalKey(Schema.Array(Schema.String)),
          nic: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/\/^[0-9]{5}$\/i/))),
          ),
          place: Schema.optionalKey(
            Schema.Struct({
              administrative_area_level1: Schema.optionalKey(Schema.String),
              administrative_area_level2: Schema.optionalKey(Schema.String),
              administrative_area_level3: Schema.optionalKey(Schema.String),
              country: Schema.optionalKey(Schema.String),
              countryiso2: Schema.optionalKey(Schema.String),
              formatted_address: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Address formatted for intelligent analysis by google maps',
                }),
              ),
              latitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              locality: Schema.optionalKey(Schema.String),
              longitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              postal_code: Schema.optionalKey(Schema.String),
              route: Schema.optionalKey(Schema.String),
              route2: Schema.optionalKey(Schema.String),
              street_number: Schema.optionalKey(Schema.String),
              sublocality: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EstablishmentIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdEstablishmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          until: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsAcdCompta: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdExportsAcdCompta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          login: Schema.String,
          password: Schema.String,
          base: Schema.String.check(Schema.isPattern(/\/^3[A-Z]{3,}$\/i/)),
          cnx: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          format: Schema.optionalKey(Schema.Literals(['universal', 'quadra', 'fiducial', 'acd'])),
          export_entities_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          start_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_last: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsMonths: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdExportsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          contact_infos: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  }),
                ),
                details: Schema.optionalKey(Schema.NullOr(Schema.String)),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Customer name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          third_account: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Third account name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          content: Schema.optionalKey(Schema.Array(SalesLineSchema)),
          columns: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String),
              designation: Schema.optionalKey(Schema.String),
              discount: Schema.optionalKey(Schema.String),
              due: Schema.optionalKey(Schema.String),
              info_total_quantity: Schema.optionalKey(Schema.String),
              quantity: Schema.optionalKey(Schema.String),
              quantity_name: Schema.optionalKey(Schema.String),
              subtotal: Schema.optionalKey(Schema.String),
              vat_percent: Schema.optionalKey(Schema.String),
            }),
          ),
          reference: Schema.optionalKey(Schema.NullOr(Schema.String)),
          discount: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              name: Schema.optionalKey(Schema.String),
              percent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          currency: Schema.optionalKey(Schema.String),
          legal_notice: Schema.optionalKey(Schema.NullOr(Schema.String)),
          bank_details_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          vat_exemption: Schema.optionalKey(
            Schema.Struct({
              article: Schema.optionalKey(Schema.NullOr(Schema.String)),
              exempted: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'specify if exempted or not' }),
              ),
              reason: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'example : micro for microentrepreneur',
                }),
              ),
            }),
          ),
          tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          downpayments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
          downpayment_cash: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          avoid_of: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          delivered_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          payment_period: Schema.NullOr(Schema.Number.check(Schema.isInt())).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          payment_methods: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('virement bancaire, chèque')),
          ),
          number_from_other_software: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(InvoiceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
          template: Schema.optionalKey(Schema.NullOr(Schema.Literals(['delivery', 'command']))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesFresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesNextnumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          written_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          contact_infos: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  }),
                ),
                details: Schema.optionalKey(Schema.NullOr(Schema.String)),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Customer name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          third_account: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Third account name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          content: Schema.optionalKey(Schema.Array(SalesLineSchema)),
          columns: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String),
              designation: Schema.optionalKey(Schema.String),
              discount: Schema.optionalKey(Schema.String),
              due: Schema.optionalKey(Schema.String),
              info_total_quantity: Schema.optionalKey(Schema.String),
              quantity: Schema.optionalKey(Schema.String),
              quantity_name: Schema.optionalKey(Schema.String),
              subtotal: Schema.optionalKey(Schema.String),
              vat_percent: Schema.optionalKey(Schema.String),
            }),
          ),
          reference: Schema.optionalKey(Schema.NullOr(Schema.String)),
          discount: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              name: Schema.optionalKey(Schema.String),
              percent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          currency: Schema.optionalKey(Schema.String),
          legal_notice: Schema.optionalKey(Schema.NullOr(Schema.String)),
          bank_details_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          vat_exemption: Schema.optionalKey(
            Schema.Struct({
              article: Schema.optionalKey(Schema.NullOr(Schema.String)),
              exempted: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'specify if exempted or not' }),
              ),
              reason: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'example : micro for microentrepreneur',
                }),
              ),
            }),
          ),
          tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          downpayments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
          downpayment_cash: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          avoid_of: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          delivered_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          payment_period: Schema.NullOr(Schema.Number.check(Schema.isInt())).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          payment_methods: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('virement bancaire, chèque')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdAvoid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdFinalize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          force_date: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesIdPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          template: Schema.optionalKey(Schema.NullOr(Schema.Literals(['delivery', 'command']))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesIdPreviewJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          template: Schema.optionalKey(Schema.NullOr(Schema.String)),
          disable_cache: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          base64: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesIdTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdUpdatestatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(Schema.Literals(['draft', 'final', 'paid'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdLogsAutoreconcile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdLogsAutoreconcile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdLogsAutoreconcile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SinaoOrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/\/^.*[a-z]+.*$\/i/))),
          billing_name: Schema.optionalKey(Schema.String),
          logo: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          legal_form: Schema.optionalKey(Schema.String),
          country_iso2: Schema.optionalKey(Schema.String),
          founding_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          founding_location: Schema.optionalKey(Schema.String),
          dissolution_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          closeaccounting_period: Schema.optionalKey(Schema.String),
          national_id: Schema.optionalKey(Schema.String),
          trade_directory_registration: Schema.optionalKey(Schema.String),
          vat_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          code_naf: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/\/^[0-9]+[a-z]$\/i/))),
          ),
          number_of_employees: Schema.optionalKey(Schema.String),
          industry: Schema.optionalKey(Schema.String),
          slogan: Schema.optionalKey(Schema.String),
          rcs: Schema.optionalKey(Schema.String),
          greffe: Schema.optionalKey(Schema.String),
          sap_number_registration: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/\/^SAP[0-9]{9}$\/i/))),
          ),
          sap_activities: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sap_date_registration: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/\/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$\/i/)),
            ),
          ),
          capital: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SinaoOrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContactOrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(Schema.isPattern(/\/^.*[a-z0-9]+.*$\/i/)),
          billing_name: Schema.optionalKey(Schema.String),
          logo: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          legal_form: Schema.optionalKey(Schema.String),
          country_iso2: Schema.optionalKey(Schema.String),
          founding_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          founding_location: Schema.optionalKey(Schema.String),
          dissolution_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          vat_system: Schema.optionalKey(Schema.String),
          closeaccounting_period: Schema.optionalKey(Schema.String),
          national_id: Schema.optionalKey(Schema.String),
          vat_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          code_naf: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/\/^[0-9]{4}[a-z]$\/i/))),
          ),
          number_of_employees: Schema.optionalKey(Schema.String),
          slogan: Schema.optionalKey(Schema.String),
          rcs: Schema.optionalKey(Schema.String),
          greffe: Schema.optionalKey(Schema.String),
          capital: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactOrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizationsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(ContactOrganizationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactOrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/\/^.*[a-z]+.*$\/i/))),
          billing_name: Schema.optionalKey(Schema.String),
          logo: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          legal_form: Schema.optionalKey(Schema.String),
          country_iso2: Schema.optionalKey(Schema.String),
          founding_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          founding_location: Schema.optionalKey(Schema.String),
          dissolution_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          vat_system: Schema.optionalKey(Schema.String),
          closeaccounting_period: Schema.optionalKey(Schema.String),
          national_id: Schema.optionalKey(Schema.String),
          vat_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          code_naf: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/\/^[0-9]{4}[a-z]$\/i/))),
          ),
          number_of_employees: Schema.optionalKey(Schema.String),
          slogan: Schema.optionalKey(Schema.String),
          rcs: Schema.optionalKey(Schema.String),
          greffe: Schema.optionalKey(Schema.String),
          capital: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactOrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdOrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizationsIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPaymentsRecipeBook: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContactPersonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          civility: Schema.optionalKey(Schema.String),
          lastname: Schema.String,
          firstname: Schema.optionalKey(Schema.String),
          picture: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactPersonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersonsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(ContactPersonSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactPersonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersonsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactPersonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersonsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          civility: Schema.optionalKey(Schema.NullOr(Schema.String)),
          lastname: Schema.optionalKey(Schema.String),
          firstname: Schema.optionalKey(Schema.String),
          picture: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactPersonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPersonsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersonsIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactPersonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPing: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductcategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductcategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          image: Schema.optionalKey(
            Schema.Union([
              Schema.instanceOf(File),
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductcategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductcategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          image: Schema.optionalKey(
            Schema.Union([
              Schema.instanceOf(File),
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductcategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          amount_accurately: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vat_percent: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          image: Schema.optionalKey(
            Schema.Union([
              Schema.instanceOf(File),
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          lifetime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          description: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['product', 'service'])),
          quantity_name: Schema.optionalKey(Schema.String),
          reference: Schema.optionalKey(Schema.String),
          account_id: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(ProductSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          amount_accurately: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vat_percent: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          image: Schema.optionalKey(
            Schema.Union([
              Schema.instanceOf(File),
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ]),
          ),
          lifetime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          description: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['product', 'service'])),
          quantity_name: Schema.optionalKey(Schema.String),
          reference: Schema.optionalKey(Schema.String),
          account_id: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductsIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductstocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductStockSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          product_id: Schema.Number.check(Schema.isInt()),
          purchase_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          bar_code: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          entered_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          expired_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          cost_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          use_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductStockSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductstocksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductStockSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          purchase_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          bar_code: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          entered_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          expired_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          cost_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          use_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductStockSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductstocksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdDestruct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          comment: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductStockSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdRentalBack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          quantity: Schema.Number.check(Schema.isInt()),
          current_return_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          use_duration: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          comment: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductStockSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdRentalExit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          future_return_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          comment: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductStockSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['account', 'supplier', 'balance'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PurchaseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          invoice: Schema.optionalKey(Schema.instanceOf(File)),
          account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          supplier_organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          title: Schema.optionalKey(Schema.String),
          supplier_name: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          amount_tax: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          currency: Schema.optionalKey(Schema.String),
          vat_detail: Schema.optionalKey(Schema.Struct({})),
          billed_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          comment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          vat_repayment: Schema.optionalKey(Schema.Literals(['payment', 'billing'])),
          payment_deadline_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          payment_account_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          payment_routing_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          payment_swift: Schema.optionalKey(Schema.NullOr(Schema.String)),
          payment_iban: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(PurchaseSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          supplier_organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          title: Schema.optionalKey(Schema.String),
          supplier_name: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          amount_tax: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          currency: Schema.optionalKey(Schema.String),
          vat_detail: Schema.optionalKey(Schema.Struct({})),
          billed_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          comment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          vat_repayment: Schema.optionalKey(Schema.Literals(['payment', 'billing'])),
          payment_deadline_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          payment_account_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          payment_routing_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          payment_swift: Schema.optionalKey(Schema.NullOr(Schema.String)),
          payment_iban: Schema.optionalKey(Schema.NullOr(Schema.String)),
          purchase_lines: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdOriginal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdPreviewJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesIdTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdThumbnailJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdUpdatestatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(Schema.Literals(['completed', 'paid'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(QuoteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          contact_infos: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  }),
                ),
                details: Schema.optionalKey(Schema.NullOr(Schema.String)),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Customer name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          third_account: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Third account name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.String),
          content: Schema.optionalKey(Schema.Array(SalesLineSchema)),
          columns: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String),
              designation: Schema.optionalKey(Schema.String),
              discount: Schema.optionalKey(Schema.String),
              due: Schema.optionalKey(Schema.String),
              info_total_quantity: Schema.optionalKey(Schema.String),
              quantity: Schema.optionalKey(Schema.String),
              quantity_name: Schema.optionalKey(Schema.String),
              subtotal: Schema.optionalKey(Schema.String),
              vat_percent: Schema.optionalKey(Schema.String),
            }),
          ),
          reference: Schema.optionalKey(Schema.String),
          discount: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              name: Schema.optionalKey(Schema.String),
              percent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          currency: Schema.optionalKey(Schema.String),
          legal_notice: Schema.optionalKey(Schema.String),
          bank_details_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          vat_exemption: Schema.optionalKey(
            Schema.Struct({
              article: Schema.optionalKey(Schema.String),
              exempted: Schema.optionalKey(Schema.Boolean),
              reason: Schema.optionalKey(Schema.String),
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          downpayment_request: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Use downpayment request value for fix downpayment',
                }),
              ),
              percent: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Use downpayment request in percent for variable downpayment',
                }),
              ),
            }),
          ),
          commercialvalidity_deadline: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          number_from_other_software: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(QuoteSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
          template: Schema.optionalKey(Schema.NullOr(Schema.Literals(['delivery', 'command']))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesFresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesNextnumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          written_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          contact_infos: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  }),
                ),
                details: Schema.optionalKey(Schema.NullOr(Schema.String)),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Customer name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          third_account: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Third account addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Third account address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Third account name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.String),
          content: Schema.optionalKey(Schema.Array(SalesLineSchema)),
          columns: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String),
              designation: Schema.optionalKey(Schema.String),
              discount: Schema.optionalKey(Schema.String),
              due: Schema.optionalKey(Schema.String),
              info_total_quantity: Schema.optionalKey(Schema.String),
              quantity: Schema.optionalKey(Schema.String),
              quantity_name: Schema.optionalKey(Schema.String),
              subtotal: Schema.optionalKey(Schema.String),
              vat_percent: Schema.optionalKey(Schema.String),
            }),
          ),
          reference: Schema.optionalKey(Schema.String),
          discount: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              name: Schema.optionalKey(Schema.String),
              percent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          currency: Schema.optionalKey(Schema.String),
          legal_notice: Schema.optionalKey(Schema.String),
          bank_details_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          vat_exemption: Schema.optionalKey(
            Schema.Struct({
              article: Schema.optionalKey(Schema.String),
              exempted: Schema.optionalKey(Schema.Boolean),
              reason: Schema.optionalKey(Schema.String),
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          downpayment_request: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Use downpayment request value for fix downpayment',
                }),
              ),
              percent: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Use downpayment request in percent for variable downpayment',
                }),
              ),
            }),
          ),
          commercialvalidity_deadline: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdDownpayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          percent: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdFinalize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          template: Schema.optionalKey(Schema.NullOr(Schema.Literals(['delivery', 'command']))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdPreviewJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          template: Schema.optionalKey(Schema.NullOr(Schema.Literals(['delivery', 'command']))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdSituationInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          progress: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesIdTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdUpdatestatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.Literals(['waiting', 'goodforagreement', 'refused', 'transformed', 'deleted']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdYousignPreviewJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          template: Schema.optionalKey(Schema.NullOr(Schema.Literals(['delivery', 'command']))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReconcile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          replace_all: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          type: Schema.Literals(['transaction', 'sales', 'purchase']),
          id: Schema.Number.check(Schema.isInt()),
          movements: Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Payment amount in cents',
              }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Object id -- create object when null (usefull for cashdesk or waiting entries)',
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals([
                'account',
                'purchase',
                'sales',
                'bank_entry',
                'cashdesk_entry',
                'waiting_entry',
              ]),
            ),
          }).annotate({
            description:
              'List of objects to reconcile with the parent object. The parent object and the children must be different, a transaction cannot be reconciled with another transaction. In this type of case, for example where a transaction was immediately refunded without going through an invoice, the transactions must be categorized in the same account',
          }),
          paid_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          rule: Schema.optionalKey(
            Schema.Struct({
              conditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Array(Schema.String).annotate({
                    description: '[property, comparator, value]',
                  }),
                ).annotate({ description: '[ [property, comparator, value], ... ]' }),
              ),
              on_event: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Event like model.event, event in [saved, created, updated, deleted]',
                  jsonSchemaExamples: ['transaction.created'],
                }),
              ),
              parameter: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['account'] }),
              ),
              value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['64'] })),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdReconcile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          type: Schema.Literals(['transaction', 'sales', 'purchase']),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReconcileBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(ReconciliationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RecurringInvoiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          contact_infos: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  }),
                ),
                details: Schema.optionalKey(Schema.NullOr(Schema.String)),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Customer name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          content: Schema.optionalKey(Schema.NullOr(Schema.Array(SalesLineSchema))),
          columns: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String),
              designation: Schema.optionalKey(Schema.String),
              discount: Schema.optionalKey(Schema.String),
              due: Schema.optionalKey(Schema.String),
              info_total_quantity: Schema.optionalKey(Schema.String),
              quantity: Schema.optionalKey(Schema.String),
              quantity_name: Schema.optionalKey(Schema.String),
              subtotal: Schema.optionalKey(Schema.String),
              vat_percent: Schema.optionalKey(Schema.String),
            }),
          ),
          currency: Schema.optionalKey(Schema.String),
          legal_notice: Schema.optionalKey(Schema.NullOr(Schema.String)),
          bank_details_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          vat_exemption: Schema.optionalKey(
            Schema.Struct({
              article: Schema.optionalKey(Schema.NullOr(Schema.String)),
              exempted: Schema.optionalKey(Schema.Boolean),
              reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
            }),
          ),
          tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          payment_period: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_invoice_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          end_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          frequency_count: Schema.Number.check(Schema.isInt()),
          frequency_duration: Schema.Literals([
            'day',
            'week',
            'month',
            'trimester',
            'semester',
            'year',
          ]),
          discount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          discount_mode: Schema.optionalKey(Schema.NullOr(Schema.Literal('percent'))),
          discount_start_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          discount_end_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          details: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orders_plan: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  end_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  model: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecurringInvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoicesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(RecurringInvoiceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecurringInvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRecurringinvoicesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesPeriods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecurringInvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          contact_infos: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer addresss (street number and address) obtained from customer object or set manually',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address subline obtained from customer object or set manually',
                  }),
                ),
                details: Schema.optionalKey(Schema.NullOr(Schema.String)),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Customer address location (city, postal code and country) obtained from customer object or set manually',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Customer name obtained from customer object or set manually',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          content: Schema.optionalKey(Schema.NullOr(Schema.Array(SalesLineSchema))),
          columns: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String),
              designation: Schema.optionalKey(Schema.String),
              discount: Schema.optionalKey(Schema.String),
              due: Schema.optionalKey(Schema.String),
              info_total_quantity: Schema.optionalKey(Schema.String),
              quantity: Schema.optionalKey(Schema.String),
              quantity_name: Schema.optionalKey(Schema.String),
              subtotal: Schema.optionalKey(Schema.String),
              vat_percent: Schema.optionalKey(Schema.String),
            }),
          ),
          currency: Schema.optionalKey(Schema.String),
          legal_notice: Schema.optionalKey(Schema.NullOr(Schema.String)),
          bank_details_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          vat_exemption: Schema.optionalKey(
            Schema.Struct({
              article: Schema.optionalKey(Schema.NullOr(Schema.String)),
              exempted: Schema.optionalKey(Schema.Boolean),
              reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
            }),
          ),
          tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
          payment_period: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_invoice_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          end_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          frequency_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          frequency_duration: Schema.optionalKey(
            Schema.Literals(['day', 'week', 'month', 'trimester', 'semester', 'year']),
          ),
          discount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          discount_mode: Schema.optionalKey(Schema.NullOr(Schema.Literal('percent'))),
          discount_start_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          discount_end_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          details: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orders_plan: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  end_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  model: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecurringInvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRecurringinvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesIdPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          until: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RelationshipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRelationshipsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRelationshipsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          is_customer: Schema.optionalKey(Schema.Boolean),
          is_supplier: Schema.optionalKey(Schema.Boolean),
          is_prospect: Schema.optionalKey(Schema.Boolean),
          importance_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          balance_initial_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_notifying: Schema.optionalKey(Schema.Boolean),
          note: Schema.optionalKey(Schema.String),
          reference: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tags: Schema.optionalKey(Schema.NullOr(Schema.String)),
          discount: Schema.optionalKey(Schema.NullOr(Schema.String)),
          details: Schema.optionalKey(Schema.NullOr(Schema.String)),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRelationshipsIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRelationshipsIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReset: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.String).annotate({
                description: '[property, comparator, value]',
              }),
            ).annotate({ description: '[ [property, comparator, value], ... ]' }),
          ),
          on_event: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['transaction.created'] }),
          ),
          parameter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['account'] }),
          ),
          value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['64'] })),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRulesExecuteOn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          model: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['transaction'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.String).annotate({
                description: '[property, comparator, value]',
              }),
            ).annotate({ description: '[ [property, comparator, value], ... ]' }),
          ),
          on_event: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['transaction.creating'] }),
          ),
          parameter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['account'] }),
          ),
          value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['64'] })),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSalesdocumentmodels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SalesDocumentModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSalesdocumentmodels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          content: Schema.optionalKey(Schema.Array(SalesLineSchema)),
          columns: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String),
              designation: Schema.optionalKey(Schema.String),
              discount: Schema.optionalKey(Schema.String),
              due: Schema.optionalKey(Schema.String),
              info_total_quantity: Schema.optionalKey(Schema.String),
              quantity: Schema.optionalKey(Schema.String),
              quantity_name: Schema.optionalKey(Schema.String),
              subtotal: Schema.optionalKey(Schema.String),
              vat_percent: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDocumentModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDocumentModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          content: Schema.optionalKey(Schema.Array(SalesLineSchema)),
          columns: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String),
              designation: Schema.optionalKey(Schema.String),
              discount: Schema.optionalKey(Schema.String),
              due: Schema.optionalKey(Schema.String),
              info_total_quantity: Schema.optionalKey(Schema.String),
              quantity: Schema.optionalKey(Schema.String),
              quantity_name: Schema.optionalKey(Schema.String),
              subtotal: Schema.optionalKey(Schema.String),
              vat_percent: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDocumentModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SEPAMandateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          customer_organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          customer_person_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          old_mandate_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mandate_id: Schema.String,
          signed_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          electronic_signature: Schema.optionalKey(Schema.String),
          customer_name: Schema.optionalKey(Schema.String),
          iban: Schema.String,
          bic: Schema.String,
          is_first: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SEPAMandateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesCredittransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesCredittransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
          amounts: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          debtor_name: Schema.optionalKey(Schema.String),
          debtor_iban: Schema.optionalKey(Schema.String),
          debtor_bic: Schema.optionalKey(Schema.String),
          btchBookg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesDirectdebit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          invoices_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesDirectdebit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          invoices_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
          amounts: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          creditor_name: Schema.optionalKey(Schema.String),
          creditor_iban: Schema.optionalKey(Schema.String),
          creditor_bic: Schema.optionalKey(Schema.String),
          creditor_ics: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SEPAMandateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          customer_organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          customer_person_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          old_mandate_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mandate_id: Schema.optionalKey(Schema.String),
          signed_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          electronic_signature: Schema.optionalKey(Schema.String),
          customer_name: Schema.optionalKey(Schema.String),
          iban: Schema.optionalKey(Schema.String),
          bic: Schema.optionalKey(Schema.String),
          is_first: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SEPAMandateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSepamandatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdServicesStripeWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdServicesStripeWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdServicesYousignWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [
                {
                  'accounting.export.journals.VE': 'VE',
                  'accounting.template.color-primary': '#003B51',
                },
              ],
            }),
          ),
          key: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSignature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          documentId: Schema.Number.check(Schema.isInt()),
          email: Schema.String,
          firstname: Schema.String,
          lastname: Schema.String,
          phone: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsChartsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          type: Schema.String,
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          period: Schema.optionalKey(
            Schema.Literals(['hourly', 'daily', 'weekly', 'monthly', 'quarterly', 'yearly']),
          ),
          start_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Literals([
              'invoice',
              'quote',
              'purchase',
              'transaction',
              'payment',
              'relationship',
            ]),
          ),
          object_property: Schema.optionalKey(Schema.String),
          calcul: Schema.optionalKey(Schema.Literals(['sum', 'avg', 'count'])),
          methods: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.String).annotate({ description: '[object_property, calcul]' }),
            ),
          ),
          object_date_property: Schema.optionalKey(Schema.String),
          group_by: Schema.optionalKey(Schema.Array(Schema.String)),
          group_by_object_name: Schema.optionalKey(Schema.String),
          exclude_keys: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.Struct({})),
          show_details: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsTimetablePurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          groups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
              }),
            ).annotate({ description: 'Array of intervals in days count' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            balance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            data: Schema.optionalKey(Schema.Array(PurchaseSchema)),
            interval: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          groups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
              }),
            ).annotate({ description: 'Array of intervals in days count' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            balance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            data: Schema.optionalKey(Schema.Array(InvoiceSchema)),
            interval: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          start_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          period: Schema.optionalKey(
            Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'yearly']),
          ),
          end_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionAnchordate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionCheckoutAddSource: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionCoupon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), code: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionExtendTrial: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionExtraStripePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), stripe_plan: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionPayAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlan: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extras: Schema.optionalKey(Schema.Array(Schema.String)),
          plans: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSubscriptionPlan: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extras: Schema.optionalKey(Schema.Array(Schema.String)),
          plans: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlansStripePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          stripe_plan: Schema.String,
          stripe_coupon: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionPlansStripePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          stripe_plan: Schema.String,
          stripe_source: Schema.optionalKey(Schema.NullOr(Schema.String)),
          stripe_coupon: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlansStripePlanCheckout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          stripe_plan: Schema.String,
          stripe_coupon: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), stripe_source: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSubscriptionSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), stripe_source: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionSourceDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), stripe_source: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          object: Schema.optionalKey(Schema.Literals(['invoice', 'quote', 'purchase', 'product'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTemplatesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplatesDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.Number.check(Schema.isInt()), id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comparator: Schema.optionalKey(
                  Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
                ),
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransactionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          contact_organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          contact_person_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cashflow_source_id: Schema.Number.check(Schema.isInt()),
          contact_name: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(Schema.isInt()),
          method: Schema.optionalKey(
            Schema.Literals([
              'check',
              'transfer',
              'cash',
              'creditcard',
              'automatic_debit',
              'creditnote',
            ]),
          ),
          received_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          label: Schema.optionalKey(Schema.String),
          details: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(TransactionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          contact_organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          contact_person_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cashflow_source_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          contact_name: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          method: Schema.optionalKey(
            Schema.Literals([
              'check',
              'transfer',
              'cash',
              'creditcard',
              'automatic_debit',
              'creditnote',
            ]),
          ),
          received_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          label: Schema.optionalKey(Schema.String),
          details: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdTransactionsIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          file_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          client_id: Schema.String,
          client_secret: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdUrssafPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          invoices_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafPayment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdUrssafPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt()),
          type: Schema.Literals(['invoice', 'quote', 'contact']),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafRegisterCustomer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

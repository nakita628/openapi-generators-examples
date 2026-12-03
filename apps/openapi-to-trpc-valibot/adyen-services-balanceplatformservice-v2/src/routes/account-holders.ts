import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountHolderCapabilitySchema,
  AccountHolderInfoSchema,
  AccountHolderSchema,
  ContactDetailsSchema,
  GetTaxFormResponseSchema,
  PaginatedBalanceAccountsResponseSchema,
  TaxFormSummaryResponseSchema,
  TransactionRulesResponseSchema,
  VerificationDeadlineSchema,
} from '../components'

const t = initTRPC.create()

export const accountHoldersRouter = t.router({
  postAccountHolders: t.procedure
    .input(AccountHolderInfoSchema)
    .output(AccountHolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AccountHolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountHoldersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        balancePlatform: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
            ),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.record(v.string(), AccountHolderCapabilitySchema),
            v.description(
              'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
            ),
          ),
        ),
        contactDetails: v.optional(
          v.pipe(
            ContactDetailsSchema,
            v.description('Contact details of the account holder.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(300)),
            v.description('Your description for the account holder.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
            ),
          ),
        ),
        migratedAccountHolderCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the migrated account holder in the classic integration.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        primaryBalanceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(150)),
            v.description('Your reference for the account holder.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'closed', 'suspended']),
            v.description(
              'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
            ),
          ),
        ),
        verificationDeadlines: v.optional(
          v.pipe(
            v.array(VerificationDeadlineSchema),
            v.description(
              'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AccountHolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersIdBalanceAccounts: t.procedure
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedBalanceAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersIdTaxForms: t.procedure
    .input(
      v.object({
        id: v.string(),
        formType: v.picklist(['US1099k', 'US1099nec']),
        year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        legalEntityId: v.optional(v.string()),
      }),
    )
    .output(GetTaxFormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersIdTransactionRules: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersIdTaxFormSummary: t.procedure
    .input(v.object({ id: v.string(), formType: v.string() }))
    .output(TaxFormSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

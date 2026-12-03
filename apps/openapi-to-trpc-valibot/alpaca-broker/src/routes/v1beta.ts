import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchCreateFundingWalletRequestSchema,
  BatchCreateFundingWalletResponseSchema,
  DemoFundingTransferSchema,
  FundingDetailPaymentTypeSchema,
  FundingWalletRecipientBankSchema,
  FundingWalletSchema,
  FundingWalletTransferSchema,
  ListTransfersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaAccountsAccountIdFundingWallet: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(FundingWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWallet: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(FundingWalletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletFundingDetails: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        payment_type: v.optional(FundingDetailPaymentTypeSchema),
        currency: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(v.object({ account_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        account_number: v.pipe(v.string(), v.description('Bank account number.')),
        account_type: v.optional(
          v.pipe(v.picklist(['checking', 'savings']), v.description('Bank account type.')),
        ),
        bank_account_holder_name: v.optional(
          v.pipe(v.string(), v.description("Bank account holder's name.")),
        ),
        bank_country: v.pipe(
          v.string(),
          v.description(
            "Two-letter code for the country in which the beneficiary's bank account is held.",
          ),
        ),
        bank_name: v.string(),
        bic_swift: v.optional(v.pipe(v.string(), v.description('BIC/SWIFT code'))),
        city: v.pipe(v.string(), v.description('City')),
        currency: v.pipe(
          v.string(),
          v.description(
            "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
          ),
        ),
        iban: v.optional(v.pipe(v.string(), v.description('IBAN code'))),
        postal_code: v.optional(v.pipe(v.string(), v.description('Postal code'))),
        routing_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
            ),
          ),
        ),
        routing_code_type: v.optional(
          v.pipe(
            v.picklist([
              'sort_code',
              'aba',
              'bsb_code',
              'institution_no',
              'bank_code',
              'branch_code',
              'clabe',
              'cnaps',
              'ifsc',
            ]),
            v.description(
              'Local payment routing system. If supplied, routing_code should also be supplied.',
            ),
          ),
        ),
        state_or_province: v.optional(v.pipe(v.string(), v.description('State or province.'))),
        street_address: v.pipe(v.string(), v.description('First line of address.')),
      }),
    )
    .output(FundingWalletRecipientBankSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(v.object({ account_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletTransfers: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(ListTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletTransfersTransferId: t.procedure
    .input(v.object({ account_id: v.string(), transfer_id: v.string() }))
    .output(FundingWalletTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWalletWithdrawal: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        desired_currency: v.optional(v.string()),
        fee_inclusive: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
          ),
        ),
        payment_type: v.optional(FundingDetailPaymentTypeSchema),
        usd_amount: v.optional(v.string()),
      }),
    )
    .output(FundingWalletTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsFundingWallet: t.procedure
    .input(BatchCreateFundingWalletRequestSchema)
    .output(BatchCreateFundingWalletResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaDemoBankingFunding: t.procedure
    .input(DemoFundingTransferSchema)
    .output(DemoFundingTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

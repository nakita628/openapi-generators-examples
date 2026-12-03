import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ account_id: z.string() }))
    .output(FundingWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWallet: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(FundingWalletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletFundingDetails: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        payment_type: FundingDetailPaymentTypeSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(z.object({ account_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        account_number: z.string().meta({ description: 'Bank account number.' }),
        account_type: z
          .enum(['checking', 'savings'])
          .meta({ description: 'Bank account type.' })
          .exactOptional(),
        bank_account_holder_name: z
          .string()
          .meta({ description: "Bank account holder's name." })
          .exactOptional(),
        bank_country: z
          .string()
          .meta({
            description:
              "Two-letter code for the country in which the beneficiary's bank account is held.",
          }),
        bank_name: z.string(),
        bic_swift: z.string().meta({ description: 'BIC/SWIFT code' }).exactOptional(),
        city: z.string().meta({ description: 'City' }),
        currency: z
          .string()
          .meta({
            description:
              "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
          }),
        iban: z.string().meta({ description: 'IBAN code' }).exactOptional(),
        postal_code: z.string().meta({ description: 'Postal code' }).exactOptional(),
        routing_code: z
          .string()
          .meta({
            description:
              'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
          })
          .exactOptional(),
        routing_code_type: z
          .enum([
            'sort_code',
            'aba',
            'bsb_code',
            'institution_no',
            'bank_code',
            'branch_code',
            'clabe',
            'cnaps',
            'ifsc',
          ])
          .meta({
            description:
              'Local payment routing system. If supplied, routing_code should also be supplied.',
          })
          .exactOptional(),
        state_or_province: z.string().meta({ description: 'State or province.' }).exactOptional(),
        street_address: z.string().meta({ description: 'First line of address.' }),
      }),
    )
    .output(FundingWalletRecipientBankSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(z.object({ account_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletTransfers: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(ListTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletTransfersTransferId: t.procedure
    .input(z.object({ account_id: z.string(), transfer_id: z.string() }))
    .output(FundingWalletTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWalletWithdrawal: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        desired_currency: z.string().exactOptional(),
        fee_inclusive: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
          })
          .exactOptional(),
        payment_type: FundingDetailPaymentTypeSchema.exactOptional(),
        usd_amount: z.string().exactOptional(),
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

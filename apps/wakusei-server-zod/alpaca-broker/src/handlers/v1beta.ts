import { os } from '@orpc/server'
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

export const getV1betaAccountsAccountIdFundingWallet = os
  .route({
    method: 'GET',
    path: '/v1beta/accounts/{account_id}/funding_wallet',
    tags: ['Funding Wallets'],
    summary: 'Retrieve funding wallet',
    description:
      'Returns the funding wallet for the specified account. Responds with 404 if the account has not been onboarded to funding wallets or a wallet has not been created.',
    successDescription: 'funding wallet',
  })
  .input(z.object({ account_id: z.string() }))
  .output(FundingWalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaAccountsAccountIdFundingWallet = os
  .route({
    method: 'POST',
    path: '/v1beta/accounts/{account_id}/funding_wallet',
    tags: ['Funding Wallets'],
    summary: 'Creates a funding wallet',
    description:
      'Creates a funding wallet for the specified account. The request is rejected if the account already has a funding wallet.',
    successDescription: 'funding wallet',
  })
  .input(z.object({ account_id: z.string() }))
  .output(FundingWalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaAccountsAccountIdFundingWalletFundingDetails = os
  .route({
    method: 'GET',
    path: '/v1beta/accounts/{account_id}/funding_wallet/funding_details',
    tags: ['Funding Wallets'],
    summary: 'Retrieve funding details',
    description:
      'Returns a list of funding details if it exists. Query parameters must be passed to create a new funding details object if none exist.',
    successDescription: 'list of wallets',
  })
  .input(
    z.object({
      account_id: z.string(),
      payment_type: FundingDetailPaymentTypeSchema.exactOptional(),
      currency: z.string().exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaAccountsAccountIdFundingWalletRecipientBank = os
  .route({
    method: 'GET',
    path: '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank',
    tags: ['Funding Wallets'],
    summary: 'Retrieve recipient bank',
    description:
      "Returns the recipient bank registered against the specified account's funding wallet. Responds with 404 if no recipient bank has been registered for the account.",
    successDescription: 'recipient bank',
  })
  .input(z.object({ account_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaAccountsAccountIdFundingWalletRecipientBank = os
  .route({
    method: 'POST',
    path: '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank',
    tags: ['Funding Wallets'],
    summary: 'Create a recipient bank',
    description:
      'Creates a new recipient bank. Returns the new recipient bank entity on success. entity.',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1betaAccountsAccountIdFundingWalletRecipientBank = os
  .route({
    method: 'DELETE',
    path: '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank',
    tags: ['Funding Wallets'],
    summary: 'Delete a recipient bank',
    description: 'deletes a recipient bank.',
    successDescription: 'recipient bank',
  })
  .input(z.object({ account_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaAccountsAccountIdFundingWalletTransfers = os
  .route({
    method: 'GET',
    path: '/v1beta/accounts/{account_id}/funding_wallet/transfers',
    tags: ['Funding Wallets'],
    summary: 'Retrieve funding wallet transfers',
    description:
      'Returns all funding wallet transfers (deposits and withdrawals) associated with the specified account.',
    successDescription: 'transfers',
  })
  .input(z.object({ account_id: z.string() }))
  .output(ListTransfersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaAccountsAccountIdFundingWalletTransfersTransferId = os
  .route({
    method: 'GET',
    path: '/v1beta/accounts/{account_id}/funding_wallet/transfers/{transfer_id}',
    tags: ['Funding Wallets'],
    summary: 'Retrieve funding wallet transfer by ID',
    description:
      'Returns a single funding wallet transfer for the specified account by `transfer_id`. Responds with 404 if no matching transfer exists for the account.',
    successDescription: 'transfer response if found',
  })
  .input(z.object({ account_id: z.string(), transfer_id: z.string() }))
  .output(FundingWalletTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaAccountsAccountIdFundingWalletWithdrawal = os
  .route({
    method: 'POST',
    path: '/v1beta/accounts/{account_id}/funding_wallet/withdrawal',
    tags: ['Funding Wallets'],
    summary: 'Create a withdrawal',
    description: 'Creates a withdrawal',
    successDescription: 'Transfer',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaAccountsFundingWallet = os
  .route({
    method: 'POST',
    path: '/v1beta/accounts/funding_wallet',
    tags: ['Funding Wallets'],
    summary: 'Batch create funding wallets',
    description:
      'Creates funding wallets for a list of accounts in a single request. Every `account_id` in the request must belong to your firm, and the request is rejected if a funding wallet already exists for any of the supplied accounts.',
    successDescription: 'Funding wallets',
  })
  .input(BatchCreateFundingWalletRequestSchema)
  .output(BatchCreateFundingWalletResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaDemoBankingFunding = os
  .route({
    method: 'POST',
    path: '/v1beta/demo/banking/funding',
    tags: ['Funding Wallets'],
    summary: 'Create sandbox deposit transfer',
    description:
      "Simulates an inbound deposit into an account's funding wallet for end-to-end testing of the deposit flow.\n\nThe transfer can only credit accounts that belong to your firm. Available in non-production (sandbox) environments only.",
    successDescription: 'Demo deposit funding transfer',
  })
  .input(DemoFundingTransferSchema)
  .output(DemoFundingTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

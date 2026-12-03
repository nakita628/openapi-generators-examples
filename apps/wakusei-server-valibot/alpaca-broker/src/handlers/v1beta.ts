import { os } from '@orpc/server'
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
  .input(v.object({ account_id: v.string() }))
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
  .input(v.object({ account_id: v.string() }))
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
    v.object({
      account_id: v.string(),
      payment_type: v.optional(FundingDetailPaymentTypeSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(v.any())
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
  .input(v.object({ account_id: v.string() }))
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
  .input(v.object({ account_id: v.string() }))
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
  .input(v.object({ account_id: v.string() }))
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
  .input(v.object({ account_id: v.string(), transfer_id: v.string() }))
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
    v.object({
      account_id: v.string(),
      desired_currency: v.optional(v.string()),
      fee_inclusive: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
          ),
        ),
      ),
      payment_type: v.optional(FundingDetailPaymentTypeSchema),
      usd_amount: v.optional(v.string()),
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

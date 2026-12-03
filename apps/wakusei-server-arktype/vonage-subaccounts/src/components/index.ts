import { type } from 'arktype'

export const InvalidNumberTransferErrorResponseSchema = type({
  detail: 'string',
  instance: 'string',
  title: 'string',
  type: 'string',
}).describe('Invalid Transfer')

export type InvalidNumberTransferErrorResponseSchema =
  typeof InvalidNumberTransferErrorResponseSchema.infer

export const TransferBalanceResponseSchema = type({
  'amount?': type('number').describe('Balance transfer amount'),
  'balance_transfer_id?': type('string').describe('Unique balance transfer ID'),
  'created_at?': type('string').describe(
    'The date and time when the balance transfer was executed',
  ),
  'from?': type('string').describe('Account the balance is transferred from'),
  'reference?': type('string').describe('Reference for the balance transfer'),
  'to?': type('string').describe('Account the balance is transferred to'),
})

export type TransferBalanceResponseSchema = typeof TransferBalanceResponseSchema.infer

export const ListBalanceTransfersResponseSchema = type({
  '_embedded?': type({ 'balance_transfers?': type(TransferBalanceResponseSchema).array() }),
})

export type ListBalanceTransfersResponseSchema = typeof ListBalanceTransfersResponseSchema.infer

export const TransferCreditResponseSchema = type({
  'amount?': type('number').describe('Credit transfer amount'),
  'created_at?': type('string').describe('The date and time when the credit transfer was executed'),
  'credit_transfer_id?': type('string').describe('Unique credit transfer ID'),
  'from?': type('string').describe('Account the credit is transferred from'),
  'reference?': type('string').describe('Reference for the credit transfer'),
  'to?': type('string').describe('Account the credit is transferred to'),
})

export type TransferCreditResponseSchema = typeof TransferCreditResponseSchema.infer

export const ListCreditTransfersResponseSchema = type({
  '_embedded?': type({ 'credit-transfers?': type(TransferCreditResponseSchema).array() }),
})

export type ListCreditTransfersResponseSchema = typeof ListCreditTransfersResponseSchema.infer

export const ModifySubaccountRequestSchema = type({
  'name?': 'string',
  'suspended?': 'boolean',
  'use_primary_account_balance?': 'boolean',
})

export type ModifySubaccountRequestSchema = typeof ModifySubaccountRequestSchema.infer

export const NewSubaccountRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'secret?': 'string',
  'use_primary_account_balance?': 'boolean',
})

export type NewSubaccountRequestSchema = typeof NewSubaccountRequestSchema.infer

export const ShortcodeNotFoundSchema = type({
  detail: 'string',
  instance: 'string',
  title: 'string',
  type: 'string',
}).describe('Shortcode Not Found')

export type ShortcodeNotFoundSchema = typeof ShortcodeNotFoundSchema.infer

export const SubaccountResponseSchema = type({
  'api_key?': type('string').describe('Unique subaccount ID.'),
  'balance?': type('number').describe(
    'Balance of the subAccount. Value is null if balance is shared with primary account.',
  ),
  'created_at?': type('string').describe('Subaccount creation date and time.'),
  'credit_limit?': type('number').describe(
    'Credit limit of the subAccount. Value is null if balance is shared with primary account.',
  ),
  'name?': type('string').describe('Name of the subaccount.'),
  'primary_account_api_key?': type('string').describe('Unique primary account ID.'),
  'suspended?': type('boolean').describe('Subaccount suspension status.'),
  'use_primary_account_balance?': type('boolean').describe(
    'Flag showing if balance is shared with primary account.',
  ),
})

export type SubaccountResponseSchema = typeof SubaccountResponseSchema.infer

export const SubaccountCreateResponseSchema = type(
  type({ 'secret?': type('string').describe('API secret of the subaccount.') }),
).and(SubaccountResponseSchema)

export type SubaccountCreateResponseSchema = typeof SubaccountCreateResponseSchema.infer

export const SubaccountsAllResponseSchema = type({
  '_embedded?': type({
    'primary_account?': SubaccountResponseSchema,
    'subaccounts?': type(SubaccountResponseSchema).array(),
  }),
})

export type SubaccountsAllResponseSchema = typeof SubaccountsAllResponseSchema.infer

export const TransferBalanceOrCreditRequestSchema = type({
  amount: 'number',
  from: 'string',
  'reference?': 'string',
  to: 'string',
})

export type TransferBalanceOrCreditRequestSchema = typeof TransferBalanceOrCreditRequestSchema.infer

export const TransferNumberRequestSchema = type({
  'country?': 'string',
  'from?': 'string',
  'number?': 'number',
  'to?': 'string',
})

export type TransferNumberRequestSchema = typeof TransferNumberRequestSchema.infer

export const TransferNumberResponseSchema = type({
  'country?': type('string').describe(
    'The two character country code in ISO 3166-1 alpha-2 format',
  ),
  'from?': type('string').describe('Account the number is transferred from'),
  'number?': type('string').describe('Number transfered'),
  'to?': type('string').describe('Account the number is transferred to'),
})

export type TransferNumberResponseSchema = typeof TransferNumberResponseSchema.infer

export const UnprovisionedErrorResponseSchema = type({
  detail: 'string',
  instance: 'string',
  title: 'string',
  type: 'string',
}).describe('Unprovisioned')

export type UnprovisionedErrorResponseSchema = typeof UnprovisionedErrorResponseSchema.infer

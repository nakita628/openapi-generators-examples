import * as z from 'zod'

export const InvalidNumberTransferErrorResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        examples: [
          'Failed to perform transfer number {number} from account {from} to {to} - The relationship between these two accounts does not allow for number transfer',
        ],
      }),
    instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: z.string().meta({ examples: ['Invalid Number Transfer'] }),
    type: z
      .string()
      .meta({
        examples: ['https://developer.nexmo.com/api-errors/subaccounts#invalid-number-transfer'],
      }),
  })
  .meta({ description: 'Invalid Transfer' })

export type InvalidNumberTransferErrorResponseSchema = z.infer<
  typeof InvalidNumberTransferErrorResponseSchema
>

export const TransferBalanceResponseSchema = z.object({
  amount: z
    .number()
    .meta({ description: 'Balance transfer amount', examples: [123.45] })
    .exactOptional(),
  balance_transfer_id: z
    .string()
    .meta({ description: 'Unique balance transfer ID', examples: ['07b5-46e1-a527-85530e625800'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time when the balance transfer was executed',
      examples: ['2019-03-02T16:34:49Z'],
    })
    .exactOptional(),
  from: z
    .string()
    .meta({ description: 'Account the balance is transferred from', examples: ['7c9738e6'] })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description: 'Reference for the balance transfer',
      examples: ['This gets added to the audit log'],
    })
    .exactOptional(),
  to: z
    .string()
    .meta({ description: 'Account the balance is transferred to', examples: ['ad6dc56f'] })
    .exactOptional(),
})

export type TransferBalanceResponseSchema = z.infer<typeof TransferBalanceResponseSchema>

export const ListBalanceTransfersResponseSchema = z.object({
  _embedded: z
    .object({ balance_transfers: z.array(TransferBalanceResponseSchema).exactOptional() })
    .exactOptional(),
})

export type ListBalanceTransfersResponseSchema = z.infer<typeof ListBalanceTransfersResponseSchema>

export const TransferCreditResponseSchema = z.object({
  amount: z
    .number()
    .meta({ description: 'Credit transfer amount', examples: [123.45] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time when the credit transfer was executed',
      examples: ['2019-03-02T16:34:49Z'],
    })
    .exactOptional(),
  credit_transfer_id: z
    .string()
    .meta({ description: 'Unique credit transfer ID', examples: ['07b5-46e1-a527-85530e625800'] })
    .exactOptional(),
  from: z
    .string()
    .meta({ description: 'Account the credit is transferred from', examples: ['7c9738e6'] })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description: 'Reference for the credit transfer',
      examples: ['This gets added to the audit log'],
    })
    .exactOptional(),
  to: z
    .string()
    .meta({ description: 'Account the credit is transferred to', examples: ['ad6dc56f'] })
    .exactOptional(),
})

export type TransferCreditResponseSchema = z.infer<typeof TransferCreditResponseSchema>

export const ListCreditTransfersResponseSchema = z.object({
  _embedded: z
    .object({ 'credit-transfers': z.array(TransferCreditResponseSchema).exactOptional() })
    .exactOptional(),
})

export type ListCreditTransfersResponseSchema = z.infer<typeof ListCreditTransfersResponseSchema>

export const ModifySubaccountRequestSchema = z.object({
  name: z
    .string()
    .meta({ examples: ['Subaccount department B'] })
    .exactOptional(),
  suspended: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  use_primary_account_balance: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type ModifySubaccountRequestSchema = z.infer<typeof ModifySubaccountRequestSchema>

export const NewSubaccountRequestSchema = z.object({
  name: z
    .string()
    .max(80)
    .meta({ examples: ['Subaccount department A'] }),
  secret: z
    .string()
    .meta({ examples: ['Password123'] })
    .exactOptional(),
  use_primary_account_balance: z
    .boolean()
    .default(true)
    .meta({ examples: [false] })
    .exactOptional(),
})

export type NewSubaccountRequestSchema = z.infer<typeof NewSubaccountRequestSchema>

export const ShortcodeNotFoundSchema = z
  .object({
    detail: z
      .string()
      .meta({
        examples: [
          'Could not transfer number {number} from account {from} to {to} - ShortCode not found',
        ],
      }),
    instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: z.string().meta({ examples: ['Invalid Number Transfer'] }),
    type: z
      .string()
      .meta({
        examples: ['https://developer.nexmo.com/api-errors/subaccounts#missing-number-transfer'],
      }),
  })
  .meta({ description: 'Shortcode Not Found' })

export type ShortcodeNotFoundSchema = z.infer<typeof ShortcodeNotFoundSchema>

export const SubaccountResponseSchema = z.object({
  api_key: z
    .string()
    .meta({ description: 'Unique subaccount ID.', examples: ['bbe6222f'] })
    .exactOptional(),
  balance: z
    .number()
    .meta({
      description:
        'Balance of the subAccount. Value is null if balance is shared with primary account.',
      examples: [100.25],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'Subaccount creation date and time.', examples: ['2018-03-02T16:34:49Z'] })
    .exactOptional(),
  credit_limit: z
    .number()
    .meta({
      description:
        'Credit limit of the subAccount. Value is null if balance is shared with primary account.',
      examples: [-100.25],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the subaccount.', examples: ['Subaccount department A'] })
    .exactOptional(),
  primary_account_api_key: z
    .string()
    .meta({ description: 'Unique primary account ID.', examples: ['acc6111f'] })
    .exactOptional(),
  suspended: z
    .boolean()
    .meta({ description: 'Subaccount suspension status.', examples: [false] })
    .exactOptional(),
  use_primary_account_balance: z
    .boolean()
    .meta({
      description: 'Flag showing if balance is shared with primary account.',
      examples: [true],
    })
    .exactOptional(),
})

export type SubaccountResponseSchema = z.infer<typeof SubaccountResponseSchema>

export const SubaccountCreateResponseSchema = z.intersection(
  z.object({
    secret: z
      .string()
      .meta({ description: 'API secret of the subaccount.', examples: ['Password123'] })
      .exactOptional(),
  }),
  SubaccountResponseSchema,
)

export type SubaccountCreateResponseSchema = z.infer<typeof SubaccountCreateResponseSchema>

export const SubaccountsAllResponseSchema = z.object({
  _embedded: z
    .object({
      primary_account: SubaccountResponseSchema.exactOptional(),
      subaccounts: z.array(SubaccountResponseSchema).exactOptional(),
    })
    .exactOptional(),
})

export type SubaccountsAllResponseSchema = z.infer<typeof SubaccountsAllResponseSchema>

export const TransferBalanceOrCreditRequestSchema = z.object({
  amount: z.number().meta({ examples: ['123.45'] }),
  from: z.string().meta({ examples: ['7c9738e6'] }),
  reference: z
    .string()
    .meta({ examples: ['This gets added to the audit log'] })
    .exactOptional(),
  to: z.string().meta({ examples: ['ad6dc56f'] }),
})

export type TransferBalanceOrCreditRequestSchema = z.infer<
  typeof TransferBalanceOrCreditRequestSchema
>

export const TransferNumberRequestSchema = z.object({
  country: z
    .string()
    .meta({ examples: ['GB'] })
    .exactOptional(),
  from: z
    .string()
    .meta({ examples: ['7c9738e6'] })
    .exactOptional(),
  number: z
    .number()
    .meta({ examples: ['23507703696'] })
    .exactOptional(),
  to: z
    .string()
    .meta({ examples: ['ad6dc56f'] })
    .exactOptional(),
})

export type TransferNumberRequestSchema = z.infer<typeof TransferNumberRequestSchema>

export const TransferNumberResponseSchema = z.object({
  country: z
    .string()
    .meta({
      description: 'The two character country code in ISO 3166-1 alpha-2 format',
      examples: ['GB'],
    })
    .exactOptional(),
  from: z
    .string()
    .meta({ description: 'Account the number is transferred from', examples: ['7c9738e6'] })
    .exactOptional(),
  number: z
    .string()
    .meta({ description: 'Number transfered', examples: ['235077036'] })
    .exactOptional(),
  to: z
    .string()
    .meta({ description: 'Account the number is transferred to', examples: ['ad6dc56f'] })
    .exactOptional(),
})

export type TransferNumberResponseSchema = z.infer<typeof TransferNumberResponseSchema>

export const UnprovisionedErrorResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        examples: ['Account acc6111f is not provisioned to access Subaccount Provisioning API'],
      }),
    instance: z.string().meta({ examples: ['158b8f199c45014ab7b08bfe9cc1c12c'] }),
    title: z.string().meta({ examples: ['Authorisation error'] }),
    type: z.string().meta({ examples: ['https://developer.nexmo.com/api-errors#unprovisioned'] }),
  })
  .meta({ description: 'Unprovisioned' })

export type UnprovisionedErrorResponseSchema = z.infer<typeof UnprovisionedErrorResponseSchema>

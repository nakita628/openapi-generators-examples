import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InvoiceCustomSectionInputSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  PaymentMethodReferenceSchema,
  PaymentTermObjectSchema,
  WalletCreateInputSchema,
  WalletFeeTypeEnumSchema,
  WalletMetadataResponseSchema,
  WalletSchema,
  WalletTransactionsPaginatedSchema,
  WalletsPaginatedSchema,
} from '../components'

export const getWallets = os
  .route({
    method: 'GET',
    path: '/wallets',
    tags: ['wallets'],
    summary: 'List all wallets',
    description: 'This endpoint is used to list all wallets with prepaid credits.',
    successDescription: 'Wallets',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': type('string'),
      'external_customer_id?': type('string'),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(WalletsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWallets = os
  .route({
    method: 'POST',
    path: '/wallets',
    tags: ['wallets'],
    summary: 'Create a wallet',
    description: 'This endpoint is used to create a wallet with prepaid credits.',
    successDescription: 'Wallet created',
  })
  .input(WalletCreateInputSchema)
  .output(WalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWalletsLagoId = os
  .route({
    method: 'GET',
    path: '/wallets/{lago_id}',
    tags: ['wallets'],
    summary: 'Retrieve a wallet',
    description: 'This endpoint is used to retrieve an existing wallet with prepaid credits.',
    successDescription: 'Wallet',
  })
  .input(type({ lago_id: type('string.uuid') }))
  .output(WalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWalletsLagoId = os
  .route({
    method: 'PUT',
    path: '/wallets/{lago_id}',
    tags: ['wallets'],
    summary: 'Update a wallet',
    description:
      'This endpoint is used to update an existing wallet with prepaid credits. A terminated wallet cannot be updated and returns a `422` error.',
    successDescription: 'Wallet updated',
  })
  .input(
    type({
      lago_id: type('string.uuid'),
      wallet: type({
        'name?': type('string | null').describe('The name of the wallet.'),
        'code?': type('string | null').describe('The code of the wallet.'),
        'priority?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
        ),
        'expiration_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
          ),
        'invoice_requires_successful_payment?': type('boolean').describe(
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        ),
        'invoice_usage_on_expiration?': type('boolean').describe(
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
        ),
        'paid_top_up_min_amount_cents?': type('number.integer | null').describe(
          'The minimum amount, in cents, of a single paid top-up transaction.',
        ),
        'paid_top_up_max_amount_cents?': type('number.integer | null').describe(
          'The maximum amount, in cents, of a single paid top-up transaction.',
        ),
        'billing_entity_code?': type('string').describe(
          'The code of the billing entity associated with the wallet.',
        ),
        'purchase_order_number?': type('string | null').describe(
          'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        ),
        'payment_term?': type(PaymentTermObjectSchema)
          .or('null')
          .describe(
            'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
          ),
        'invoice_custom_section?': InvoiceCustomSectionInputSchema,
        'recurring_transaction_rules?': type(
          type({
            'lago_id?': type('string.uuid').describe(
              'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
            ),
            trigger: type("'interval' | 'threshold'").describe(
              'The trigger. Possible values are `interval` or `threshold`.',
            ),
            'method?': type("'fixed' | 'target'").describe(
              'The method used for recurring top-up. Possible values are `fixed` or `target`.',
            ),
            'interval?': type(
              "'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'",
            ).describe(
              'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
            ),
            'threshold_credits?': type('string')
              .and(/^[0-9]+.?[0-9]*$/)
              .describe(
                'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
              ),
            'paid_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
              .or('null')
              .describe(
                'The number of paid credits. Required only if there is no granted credits.',
              ),
            'granted_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
              .or('null')
              .describe(
                'The number of free granted credits. Required only if there is no paid credits.',
              ),
            'grants_target_top_up?': type('boolean | null').describe(
              'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
            ),
            'started_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              ),
            'expiration_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
              ),
            'target_ongoing_balance?': type('string')
              .and(/^[0-9]+.?[0-9]*$/)
              .describe(
                'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
              ),
            'invoice_requires_successful_payment?': type('boolean').describe(
              'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
            ),
            'transaction_metadata?': type(
              type({
                'key?': type('string').describe('The unique identifier for the attribute.'),
                'value?': type('string').describe('The value associated with the key.'),
              }),
            )
              .array()
              .describe(
                'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
              ),
            'transaction_name?': type('string | null').describe(
              'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
            ),
            'purchase_order_number?': type('string | null').describe(
              "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
            ),
            'ignore_paid_top_up_limits?': type('boolean').describe(
              'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
            ),
            'invoice_custom_section?': InvoiceCustomSectionInputSchema,
            'payment_method?': PaymentMethodReferenceSchema.describe(
              'Optional payment method to use for processing recurring top-up payments.',
            ),
          }).describe('Object that represents rule for wallet recurring transactions.'),
        )
          .array()
          .describe(
            'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
          ),
        'payment_method?': PaymentMethodReferenceSchema.describe(
          'Optional payment method to use for processing wallet top-up payments.',
        ),
        'applies_to?': type(
          type({
            'fee_types?': type(type(WalletFeeTypeEnumSchema).array())
              .or('null')
              .describe(
                "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
              ),
            'billable_metric_codes?': type('string[] | null').describe(
              "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
            ),
          }),
        )
          .or('null')
          .describe(
            'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
          ),
        'metadata?': MetadataInputSchema,
      }),
    }),
  )
  .output(WalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWalletsLagoId = os
  .route({
    method: 'DELETE',
    path: '/wallets/{lago_id}',
    tags: ['wallets'],
    summary: 'Terminate a wallet',
    description: 'This endpoint is used to terminate an existing wallet with prepaid credits.',
    successDescription: 'Wallet terminated',
  })
  .input(type({ lago_id: type('string.uuid') }))
  .output(WalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletsLagoIdMetadata = os
  .route({
    method: 'POST',
    path: '/wallets/{lago_id}/metadata',
    tags: ['wallets'],
    summary: 'Replace wallet metadata',
    description:
      'This endpoint replaces all existing metadata on a wallet with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
    successDescription: 'Wallet metadata replaced',
  })
  .input(type({ lago_id: type('string.uuid'), metadata: MetadataObjectSchema }))
  .output(WalletMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWalletsLagoIdMetadata = os
  .route({
    method: 'DELETE',
    path: '/wallets/{lago_id}/metadata',
    tags: ['wallets'],
    summary: 'Delete all wallet metadata',
    description: 'This endpoint removes all metadata from a wallet.',
    successDescription: 'Wallet metadata deleted',
  })
  .input(type({ lago_id: type('string.uuid') }))
  .output(WalletMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWalletsLagoIdMetadata = os
  .route({
    method: 'PATCH',
    path: '/wallets/{lago_id}/metadata',
    tags: ['wallets'],
    summary: 'Merge wallet metadata',
    description:
      'This endpoint merges the provided metadata with existing metadata on the wallet.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
    successDescription: 'Wallet metadata merged',
  })
  .input(type({ lago_id: type('string.uuid'), metadata: MetadataObjectSchema }))
  .output(WalletMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWalletsLagoIdMetadataKey = os
  .route({
    method: 'DELETE',
    path: '/wallets/{lago_id}/metadata/{key}',
    tags: ['wallets'],
    summary: 'Delete a metadata key',
    description: 'This endpoint removes a single metadata key from a wallet.',
    successDescription: 'Metadata key deleted',
  })
  .input(type({ lago_id: type('string.uuid'), key: type('string') }))
  .output(WalletMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWalletsLagoIdWalletTransactions = os
  .route({
    method: 'GET',
    path: '/wallets/{lago_id}/wallet_transactions',
    tags: ['wallets'],
    summary: 'List all wallet transactions',
    description: 'This endpoint is used to list all wallet transactions.',
    successDescription: 'Wallet transactions',
  })
  .input(
    type({
      lago_id: type('string.uuid'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type('string'),
      'transaction_status?': type('string'),
      'transaction_type?': type('string'),
      'metadata[key]?': type('string'),
    }),
  )
  .output(WalletTransactionsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

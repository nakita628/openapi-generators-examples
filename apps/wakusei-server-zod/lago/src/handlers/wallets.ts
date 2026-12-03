import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      external_customer_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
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
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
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
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      wallet: z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the wallet.', examples: ['new_name'] })
          .exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ description: 'The code of the wallet.', examples: ['prepaid'] })
          .exactOptional(),
        priority: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
            examples: [50],
          })
          .exactOptional(),
        expiration_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
            examples: ['2022-07-07T23:59:59Z'],
          })
          .exactOptional(),
        invoice_requires_successful_payment: z
          .boolean()
          .meta({
            description:
              'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
            examples: [false],
          })
          .exactOptional(),
        invoice_usage_on_expiration: z
          .boolean()
          .meta({
            description:
              'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
            examples: [false],
          })
          .exactOptional(),
        paid_top_up_min_amount_cents: z
          .int()
          .nullable()
          .meta({
            description: 'The minimum amount, in cents, of a single paid top-up transaction.',
            examples: [100],
          })
          .exactOptional(),
        paid_top_up_max_amount_cents: z
          .int()
          .nullable()
          .meta({
            description: 'The maximum amount, in cents, of a single paid top-up transaction.',
            examples: [1000],
          })
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({
            description: 'The code of the billing entity associated with the wallet.',
            examples: ['default'],
          })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .nullable()
          .meta({
            description:
              'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
            examples: ['PO-123'],
          })
          .exactOptional(),
        payment_term: z
          .xor([PaymentTermObjectSchema, z.null()])
          .meta({
            description:
              'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
          })
          .exactOptional(),
        invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
        recurring_transaction_rules: z
          .array(
            z
              .object({
                lago_id: z
                  .uuid()
                  .meta({
                    description:
                      'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  })
                  .exactOptional(),
                trigger: z
                  .enum(['interval', 'threshold'])
                  .meta({
                    description: 'The trigger. Possible values are `interval` or `threshold`.',
                    examples: ['interval'],
                  }),
                method: z
                  .enum(['fixed', 'target'])
                  .meta({
                    description:
                      'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                    examples: ['target'],
                  })
                  .exactOptional(),
                interval: z
                  .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
                  .meta({
                    description:
                      'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                    examples: ['monthly'],
                  })
                  .exactOptional(),
                threshold_credits: z
                  .string()
                  .regex(/^[0-9]+.?[0-9]*$/)
                  .meta({
                    description:
                      'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                    examples: ['20.0'],
                  })
                  .exactOptional(),
                paid_credits: z
                  .string()
                  .regex(/^[0-9]+.?[0-9]*$/)
                  .nullable()
                  .meta({
                    description:
                      'The number of paid credits. Required only if there is no granted credits.',
                    examples: ['20.0'],
                  })
                  .exactOptional(),
                granted_credits: z
                  .string()
                  .regex(/^[0-9]+.?[0-9]*$/)
                  .nullable()
                  .meta({
                    description:
                      'The number of free granted credits. Required only if there is no paid credits.',
                    examples: ['10.0'],
                  })
                  .exactOptional(),
                grants_target_top_up: z
                  .boolean()
                  .nullable()
                  .meta({
                    description:
                      'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                    examples: [false],
                  })
                  .exactOptional(),
                started_at: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({
                    description:
                      'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                    examples: ['2022-08-08T00:00:00Z'],
                  })
                  .exactOptional(),
                expiration_at: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({
                    description:
                      'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                    examples: ['2023-09-30T23:59:59Z'],
                  })
                  .exactOptional(),
                target_ongoing_balance: z
                  .string()
                  .regex(/^[0-9]+.?[0-9]*$/)
                  .meta({
                    description:
                      'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                    examples: ['200.0'],
                  })
                  .exactOptional(),
                invoice_requires_successful_payment: z
                  .boolean()
                  .meta({
                    description:
                      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                    examples: [false],
                  })
                  .exactOptional(),
                transaction_metadata: z
                  .array(
                    z.object({
                      key: z
                        .string()
                        .meta({ description: 'The unique identifier for the attribute.' })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ description: 'The value associated with the key.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                    examples: [
                      [
                        { key: 'example_key', value: 'example_value' },
                        { key: 'another_key', value: 'another_value' },
                      ],
                    ],
                  })
                  .exactOptional(),
                transaction_name: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                    examples: ["Tokens for models 'high-fidelity-boost'"],
                  })
                  .exactOptional(),
                purchase_order_number: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                    examples: ['PO-123'],
                  })
                  .exactOptional(),
                ignore_paid_top_up_limits: z
                  .boolean()
                  .meta({
                    description:
                      'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                    examples: [false],
                  })
                  .exactOptional(),
                invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
                payment_method: PaymentMethodReferenceSchema.meta({
                  description:
                    'Optional payment method to use for processing recurring top-up payments.',
                }).exactOptional(),
              })
              .meta({
                description: 'Object that represents rule for wallet recurring transactions.',
              }),
          )
          .meta({
            description:
              'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
          })
          .exactOptional(),
        payment_method: PaymentMethodReferenceSchema.meta({
          description: 'Optional payment method to use for processing wallet top-up payments.',
        }).exactOptional(),
        applies_to: z
          .object({
            fee_types: z
              .array(WalletFeeTypeEnumSchema)
              .nullable()
              .meta({
                description:
                  "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                examples: [['charge']],
              })
              .exactOptional(),
            billable_metric_codes: z
              .array(z.string())
              .nullable()
              .meta({
                description:
                  "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                examples: [[]],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
          })
          .exactOptional(),
        metadata: MetadataInputSchema.exactOptional(),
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
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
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
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      metadata: MetadataObjectSchema,
    }),
  )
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
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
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
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      metadata: MetadataObjectSchema,
    }),
  )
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
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      key: z.string().meta({ examples: ['external_id'] }),
    }),
  )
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
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['pending'] })
        .exactOptional(),
      transaction_status: z
        .string()
        .meta({ examples: ['purchased'] })
        .exactOptional(),
      transaction_type: z
        .string()
        .meta({ examples: ['inbound'] })
        .exactOptional(),
      'metadata[key]': z
        .string()
        .meta({ examples: ['someValue'] })
        .exactOptional(),
    }),
  )
  .output(WalletTransactionsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

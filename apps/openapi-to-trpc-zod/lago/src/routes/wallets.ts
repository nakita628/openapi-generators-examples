import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const walletsRouter = t.router({
  getWallets: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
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
          .array(z.string())
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(WalletsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWallets: t.procedure
    .input(WalletCreateInputSchema)
    .output(WalletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletsLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletsLagoId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWalletsLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WalletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletsLagoIdMetadata: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(WalletMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWalletsLagoIdMetadata: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WalletMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletsLagoIdMetadata: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(WalletMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWalletsLagoIdMetadataKey: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    )
    .output(WalletMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletsLagoIdWalletTransactions: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      external_customer_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      wallet: v.partial(
        v.object({
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The name of the wallet.'),
            v.metadata({ examples: ['new_name'] }),
          ),
          code: v.pipe(
            v.nullable(v.string()),
            v.description('The code of the wallet.'),
            v.metadata({ examples: ['prepaid'] }),
          ),
          priority: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
            ),
            v.metadata({ examples: [50] }),
          ),
          expiration_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
            ),
            v.metadata({ examples: ['2022-07-07T23:59:59Z'] }),
          ),
          invoice_requires_successful_payment: v.pipe(
            v.boolean(),
            v.description(
              'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
            ),
            v.metadata({ examples: [false] }),
          ),
          invoice_usage_on_expiration: v.pipe(
            v.boolean(),
            v.description(
              'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
            ),
            v.metadata({ examples: [false] }),
          ),
          paid_top_up_min_amount_cents: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The minimum amount, in cents, of a single paid top-up transaction.'),
            v.metadata({ examples: [100] }),
          ),
          paid_top_up_max_amount_cents: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The maximum amount, in cents, of a single paid top-up transaction.'),
            v.metadata({ examples: [1000] }),
          ),
          billing_entity_code: v.pipe(
            v.string(),
            v.description('The code of the billing entity associated with the wallet.'),
            v.metadata({ examples: ['default'] }),
          ),
          purchase_order_number: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
            ),
            v.metadata({ examples: ['PO-123'] }),
          ),
          payment_term: v.pipe(
            v.union([PaymentTermObjectSchema, v.null()]),
            v.description(
              'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
            ),
          ),
          invoice_custom_section: InvoiceCustomSectionInputSchema,
          recurring_transaction_rules: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  lago_id: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description(
                        'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                      ),
                      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                    ),
                  ),
                  trigger: v.pipe(
                    v.picklist(['interval', 'threshold']),
                    v.description('The trigger. Possible values are `interval` or `threshold`.'),
                    v.metadata({ examples: ['interval'] }),
                  ),
                  method: v.optional(
                    v.pipe(
                      v.picklist(['fixed', 'target']),
                      v.description(
                        'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                      ),
                      v.metadata({ examples: ['target'] }),
                    ),
                  ),
                  interval: v.optional(
                    v.pipe(
                      v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
                      v.description(
                        'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                      ),
                      v.metadata({ examples: ['monthly'] }),
                    ),
                  ),
                  threshold_credits: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
                      v.description(
                        'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                      ),
                      v.metadata({ examples: ['20.0'] }),
                    ),
                  ),
                  paid_credits: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
                      v.description(
                        'The number of paid credits. Required only if there is no granted credits.',
                      ),
                      v.metadata({ examples: ['20.0'] }),
                    ),
                  ),
                  granted_credits: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
                      v.description(
                        'The number of free granted credits. Required only if there is no paid credits.',
                      ),
                      v.metadata({ examples: ['10.0'] }),
                    ),
                  ),
                  grants_target_top_up: v.optional(
                    v.pipe(
                      v.nullable(v.boolean()),
                      v.description(
                        'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  ),
                  started_at: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                      ),
                      v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
                    ),
                  ),
                  expiration_at: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                      ),
                      v.metadata({ examples: ['2023-09-30T23:59:59Z'] }),
                    ),
                  ),
                  target_ongoing_balance: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
                      v.description(
                        'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                      ),
                      v.metadata({ examples: ['200.0'] }),
                    ),
                  ),
                  invoice_requires_successful_payment: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  ),
                  transaction_metadata: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            key: v.pipe(
                              v.string(),
                              v.description('The unique identifier for the attribute.'),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description('The value associated with the key.'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                      ),
                      v.metadata({
                        examples: [
                          [
                            { key: 'example_key', value: 'example_value' },
                            { key: 'another_key', value: 'another_value' },
                          ],
                        ],
                      }),
                    ),
                  ),
                  transaction_name: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                      ),
                      v.metadata({ examples: ["Tokens for models 'high-fidelity-boost'"] }),
                    ),
                  ),
                  purchase_order_number: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                      ),
                      v.metadata({ examples: ['PO-123'] }),
                    ),
                  ),
                  ignore_paid_top_up_limits: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  ),
                  invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
                  payment_method: v.optional(
                    v.pipe(
                      PaymentMethodReferenceSchema,
                      v.description(
                        'Optional payment method to use for processing recurring top-up payments.',
                      ),
                    ),
                  ),
                }),
                v.description('Object that represents rule for wallet recurring transactions.'),
              ),
            ),
            v.description(
              'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
            ),
          ),
          payment_method: v.pipe(
            PaymentMethodReferenceSchema,
            v.description('Optional payment method to use for processing wallet top-up payments.'),
          ),
          applies_to: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  fee_types: v.pipe(
                    v.nullable(v.array(WalletFeeTypeEnumSchema)),
                    v.description(
                      "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                    ),
                    v.metadata({ examples: [['charge']] }),
                  ),
                  billable_metric_codes: v.pipe(
                    v.nullable(v.array(v.string())),
                    v.description(
                      "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                    ),
                    v.metadata({ examples: [[]] }),
                  ),
                }),
              ),
            ),
            v.description(
              'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
            ),
          ),
          metadata: MetadataInputSchema,
        }),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['pending'] }))),
      transaction_status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['purchased'] }))),
      transaction_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['inbound'] }))),
      'metadata[key]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['someValue'] }))),
    }),
  )
  .output(WalletTransactionsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ChargeFilterInputSchema,
  ChargeFilterResponseSchema,
  ChargeFiltersPaginatedSchema,
  ChargeInputSchema,
  ChargeModelEnumSchema,
  ChargeObjectPropertiesSchema,
  ChargePropertiesSchema,
  ChargeSchema,
  ChargesPaginatedSchema,
  CurrencySchema,
  FixedChargeInputSchema,
  FixedChargePropertiesSchema,
  FixedChargeSchema,
  FixedChargesPaginatedSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  MinimumCommitmentInputSchema,
  PlanCreateInputSchema,
  PlanEntitlementSchema,
  PlanEntitlementsSchema,
  PlanMetadataResponseSchema,
  PlanSchema,
  PlansPaginatedSchema,
  TaxCodesSchema,
  UsageThresholdInputSchema,
} from '../components'

export const getPlans = os
  .route({
    method: 'GET',
    path: '/plans',
    tags: ['plans'],
    summary: 'List all plans',
    description: 'This endpoint retrieves all existing plans.',
    successDescription: 'Plans',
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
    }),
  )
  .output(PlansPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlans = os
  .route({
    method: 'POST',
    path: '/plans',
    tags: ['plans'],
    summary: 'Create a plan',
    description:
      'This endpoint creates a plan with subscription and usage-based charges. It supports flexible billing cadence (in-advance or in-arrears) and allows for both recurring and metered charges.',
    successDescription: 'Plan created',
  })
  .input(PlanCreateInputSchema)
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCode = os
  .route({
    method: 'GET',
    path: '/plans/{code}',
    tags: ['plans'],
    summary: 'Retrieve a plan',
    description: 'This endpoint retrieves a specific plan.',
    successDescription: 'Plan',
  })
  .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPlansCode = os
  .route({
    method: 'PUT',
    path: '/plans/{code}',
    tags: ['plans'],
    summary: 'Update a plan',
    description:
      'This endpoint updates a specific plan with subscription and usage-based charges. It supports flexible billing cadence (in-advance or in-arrears) and allows for both recurring and metered charges.',
    successDescription: 'Plan updated',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      plan: z.object({
        name: z
          .string()
          .meta({ description: 'The name of the plan.', examples: ['Startup'] })
          .exactOptional(),
        invoice_display_name: z
          .string()
          .nullable()
          .meta({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
            examples: ['Startup plan'],
          })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
            examples: ['startup'],
          })
          .exactOptional(),
        interval: z
          .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
          .meta({
            description:
              'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
            examples: ['monthly'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'The description on the plan.',
            examples: ['Plan for early stage startups.'],
          })
          .exactOptional(),
        amount_cents: z
          .int()
          .meta({
            description:
              'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
            examples: [10000],
          })
          .exactOptional(),
        amount_currency: CurrencySchema.meta({
          description:
            "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
          examples: ['USD'],
        }).exactOptional(),
        trial_period: z
          .number()
          .nullable()
          .meta({
            description:
              'The duration in days during which the base cost of the plan is offered for free.',
            examples: [5],
          })
          .exactOptional(),
        pay_in_advance: z
          .boolean()
          .meta({
            description:
              'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
            examples: [true],
          })
          .exactOptional(),
        bill_charges_monthly: z
          .boolean()
          .nullable()
          .meta({
            description:
              "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
            examples: [null],
          })
          .exactOptional(),
        bill_fixed_charges_monthly: z
          .boolean()
          .nullable()
          .meta({
            description:
              "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
            examples: [null],
          })
          .exactOptional(),
        tax_codes: TaxCodesSchema.exactOptional(),
        minimum_commitment: MinimumCommitmentInputSchema.exactOptional(),
        charges: z
          .array(
            z.object({
              id: z
                .uuid()
                .meta({
                  description: 'Unique identifier of the charge created by Lago.',
                  examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                })
                .exactOptional(),
              billable_metric_id: z
                .uuid()
                .meta({
                  description: 'Unique identifier of the billable metric created by Lago.',
                  examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                })
                .exactOptional(),
              code: z
                .string()
                .meta({
                  description:
                    'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
                  examples: ['api_requests_charge'],
                })
                .exactOptional(),
              charge_model: ChargeModelEnumSchema.exactOptional(),
              pay_in_advance: z
                .boolean()
                .meta({
                  description:
                    'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
                  examples: [false],
                })
                .exactOptional(),
              invoiceable: z
                .boolean()
                .meta({
                  description:
                    'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
                  examples: [true],
                })
                .exactOptional(),
              regroup_paid_fees: z
                .literal('invoice')
                .nullable()
                .meta({
                  description:
                    'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
                  examples: ['invoice'],
                })
                .exactOptional(),
              invoice_display_name: z
                .string()
                .meta({
                  description:
                    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                  examples: ['Setup'],
                })
                .exactOptional(),
              prorated: z
                .boolean()
                .meta({
                  description:
                    'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
                  examples: [false],
                })
                .exactOptional(),
              min_amount_cents: z
                .int()
                .meta({
                  description:
                    'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                  examples: [0],
                })
                .exactOptional(),
              properties: ChargeObjectPropertiesSchema.meta({
                description: 'List of all thresholds utilized for calculating the charge.',
              }).exactOptional(),
              filters: z
                .array(ChargeFilterInputSchema)
                .meta({
                  description:
                    'List of filters used to apply differentiated pricing based on additional event properties.',
                })
                .exactOptional(),
              tax_codes: TaxCodesSchema.exactOptional(),
              applied_pricing_unit: z
                .object({
                  code: z
                    .string()
                    .meta({
                      description:
                        'The code of the pricing unit. Only used when the charge is created by this request.',
                      examples: ['credits'],
                    })
                    .exactOptional(),
                  conversion_rate: z
                    .string()
                    .meta({
                      description:
                        "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                      examples: ['0.5'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
                })
                .exactOptional(),
              accepts_target_wallet: z
                .boolean()
                .nullable()
                .meta({
                  description:
                    'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
                  examples: [false],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Additional usage-based charges for this plan.',
            examples: [
              [
                {
                  billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a91',
                  charge_model: 'package',
                  invoiceable: true,
                  invoice_display_name: 'Setup',
                  pay_in_advance: false,
                  prorated: false,
                  min_amount_cents: 3000,
                  properties: { amount: '30', free_units: 100, package_size: 1000 },
                  tax_codes: ['french_standard_vat'],
                },
                {
                  billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a92',
                  charge_model: 'graduated',
                  invoiceable: true,
                  invoice_display_name: 'Setup',
                  pay_in_advance: false,
                  prorated: false,
                  min_amount_cents: 0,
                  properties: {
                    graduated_ranges: [
                      { to_value: 10, from_value: 0, flat_amount: '10', per_unit_amount: '0.5' },
                      { to_value: null, from_value: 11, flat_amount: '0', per_unit_amount: '0.4' },
                    ],
                  },
                },
                {
                  billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a93',
                  charge_model: 'standard',
                  invoiceable: true,
                  invoice_display_name: 'Setup',
                  pay_in_advance: true,
                  regroup_paid_fees: null,
                  prorated: false,
                  min_amount_cents: 0,
                  properties: {},
                },
                {
                  billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a94',
                  charge_model: 'volume',
                  invoiceable: true,
                  invoice_display_name: 'Setup',
                  pay_in_advance: false,
                  prorated: false,
                  min_amount_cents: 0,
                  properties: {
                    volume_ranges: [
                      { from_value: 0, to_value: 100, flat_amount: '0', per_unit_amount: '0' },
                      { from_value: 101, to_value: null, flat_amount: '0', per_unit_amount: '0.5' },
                    ],
                  },
                },
                {
                  billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a95',
                  charge_model: 'percentage',
                  invoiceable: false,
                  invoice_display_name: 'Setup',
                  pay_in_advance: true,
                  regroup_paid_fees: 'invoice',
                  prorated: false,
                  min_amount_cents: 0,
                  properties: {
                    rate: '1',
                    fixed_amount: '0.5',
                    free_units_per_events: 5,
                    free_units_per_total_aggregation: '500',
                  },
                },
              ],
            ],
          })
          .exactOptional(),
        fixed_charges: z
          .array(
            z.object({
              id: z
                .uuid()
                .meta({
                  description:
                    'Unique identifier of the fixed charge created by Lago (required for updates).',
                  examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                })
                .exactOptional(),
              add_on_id: z
                .uuid()
                .meta({
                  description: 'Unique identifier of the add-on associated with this fixed charge.',
                  examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                })
                .exactOptional(),
              code: z
                .string()
                .meta({
                  description:
                    'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
                  examples: ['setup_fee'],
                })
                .exactOptional(),
              invoice_display_name: z
                .string()
                .meta({
                  description:
                    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                  examples: ['Setup fee'],
                })
                .exactOptional(),
              units: z
                .number()
                .default(0)
                .meta({
                  description:
                    'The number of units for the fixed charge. Defaults to 0 if not provided.',
                  examples: [1],
                })
                .exactOptional(),
              charge_model: z
                .enum(['standard', 'graduated', 'volume'])
                .meta({
                  description:
                    'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
                  examples: ['standard'],
                })
                .exactOptional(),
              pay_in_advance: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
                  examples: [false],
                })
                .exactOptional(),
              prorated: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
                  examples: [false],
                })
                .exactOptional(),
              properties: FixedChargePropertiesSchema.meta({
                description: 'List of all thresholds utilized for calculating the fixed charge.',
              }).exactOptional(),
              tax_codes: TaxCodesSchema.meta({
                description: 'List of taxes applied to the fixed charge.',
              }).exactOptional(),
              apply_units_immediately: z
                .boolean()
                .meta({
                  description:
                    'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
                  examples: [true],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Additional fixed charges for this plan.',
            examples: [
              [
                {
                  id: '1a901a90-1a90-1a90-1a90-1a901a901a90',
                  invoice_display_name: 'New Setup Fee',
                  charge_model: 'standard',
                  apply_units_immediately: true,
                  units: 5,
                },
                {
                  add_on_id: '1a901a90-1a90-1a90-1a90-1a901a901a90',
                  code: 'setup_fee',
                  invoice_display_name: 'Setup Fee',
                  charge_model: 'standard',
                  pay_in_advance: true,
                  prorated: false,
                  properties: { amount: '500' },
                  units: 1,
                  apply_units_immediately: false,
                  tax_codes: ['french_standard_vat'],
                },
                {
                  add_on_id: '4d604d60-4d60-4d60-4d60-4d604d604d60',
                  invoice_display_name: 'Support Tier',
                  charge_model: 'graduated',
                  pay_in_advance: false,
                  prorated: true,
                  properties: {
                    graduated_ranges: [
                      { from_value: 0, to_value: 10, per_unit_amount: '5', flat_amount: '200' },
                      { from_value: 11, to_value: null, per_unit_amount: '1', flat_amount: '300' },
                    ],
                  },
                  units: 2,
                },
                {
                  add_on_id: '6f406f40-6f40-6f40-6f40-6f406f406f40',
                  charge_model: 'volume',
                  properties: {
                    volume_ranges: [
                      { from_value: 0, to_value: 100, per_unit_amount: '2', flat_amount: '1' },
                      { from_value: 101, to_value: null, per_unit_amount: '1', flat_amount: '0' },
                    ],
                  },
                  units: 50,
                },
              ],
            ],
          })
          .exactOptional(),
        usage_thresholds: z
          .array(UsageThresholdInputSchema)
          .meta({ description: 'List of usage thresholds to apply to the plan.' })
          .exactOptional(),
        cascade_updates: z
          .boolean()
          .meta({
            description:
              'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
            examples: [true],
          })
          .exactOptional(),
        metadata: MetadataInputSchema.exactOptional(),
      }),
    }),
  )
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansCode = os
  .route({
    method: 'DELETE',
    path: '/plans/{code}',
    tags: ['plans'],
    summary: 'Delete a plan',
    description:
      'This endpoint deletes a specific plan. Note that this plan could be associated with active subscriptions.',
    successDescription: 'Plan deleted',
  })
  .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCodeEntitlements = os
  .route({
    method: 'GET',
    path: '/plans/{code}/entitlements',
    tags: ['entitlements'],
    summary: 'List all entitlements',
    description: 'This endpoint retrieves all entitlements for a specific plan.',
    successDescription: 'List of entitlements',
  })
  .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
  .output(PlanEntitlementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlansCodeEntitlements = os
  .route({
    method: 'POST',
    path: '/plans/{code}/entitlements',
    tags: ['entitlements'],
    summary: 'Create an entitlement',
    description:
      'This endpoint creates new entitlements by adding features to a plan. Note that all existing entitlements will be deleted and replaced by the ones provided. Sending an empty `entitlements` object, or omitting the key, therefore removes every entitlement of the plan. To add a new entitlement without removing the existing ones, use PATCH. The feature must exist and all privileges must be valid for the feature.',
    successDescription: 'Entitlement created',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      entitlements: z
        .record(
          z.string(),
          z
            .record(z.string(), z.xor([z.int(), z.boolean(), z.string()]))
            .meta({
              description:
                'Privilege values for this feature. All privileges must exist on the feature.',
            }),
        )
        .meta({
          description:
            'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
          examples: [
            { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
          ],
        })
        .exactOptional(),
    }),
  )
  .output(PlanEntitlementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlansCodeEntitlements = os
  .route({
    method: 'PATCH',
    path: '/plans/{code}/entitlements',
    tags: ['entitlements'],
    summary: 'Partial update of an entitlement',
    description:
      "This accepts a list of entitlements to update. If the feature isn't part of the plan yet, it's added with all the privileges from the payload. If the feature is already part of the plan, the privilege and values are updated or added. All privileges must be valid for the feature. All features and privileges not part of the payload are left untouched. To remove privileges or features, use the DELETE endpoints.",
    successDescription: 'Entitlement updated',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      entitlements: z
        .record(
          z.string(),
          z
            .record(z.string(), z.xor([z.int(), z.boolean(), z.string()]))
            .meta({
              description:
                'Privilege values for this feature. All privileges must exist on the feature.',
            }),
        )
        .meta({
          description:
            'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
          examples: [
            { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
          ],
        })
        .exactOptional(),
    }),
  )
  .output(PlanEntitlementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCodeEntitlementsFeatureCode = os
  .route({
    method: 'GET',
    path: '/plans/{code}/entitlements/{feature_code}',
    tags: ['entitlements'],
    summary: 'Retrieve an entitlement',
    description: 'This endpoint retrieves a specific entitlement for a plan.',
    successDescription: 'Entitlement',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      feature_code: z.string().meta({ examples: ['seats'] }),
    }),
  )
  .output(PlanEntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansCodeEntitlementsFeatureCode = os
  .route({
    method: 'DELETE',
    path: '/plans/{code}/entitlements/{feature_code}',
    tags: ['entitlements'],
    summary: 'Delete an entitlement',
    description:
      'This endpoint deletes an existing entitlement by removing the feature from the plan.',
    successDescription: 'Entitlement deleted',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      feature_code: z.string().meta({ examples: ['seats'] }),
    }),
  )
  .output(PlanEntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode = os
  .route({
    method: 'DELETE',
    path: '/plans/{code}/entitlements/{feature_code}/privileges/{privilege_code}',
    tags: ['entitlements'],
    summary: 'Remove a privilege from an entitlement',
    description:
      'This endpoint removes a specific privilege and its value from an entitlement. The privilege remains untouched on the original feature.',
    successDescription: 'Entitlement with privilege removed',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      feature_code: z.string().meta({ examples: ['seats'] }),
      privilege_code: z.string().meta({ examples: ['max_admins'] }),
    }),
  )
  .output(PlanEntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlansCodeMetadata = os
  .route({
    method: 'POST',
    path: '/plans/{code}/metadata',
    tags: ['plans'],
    summary: 'Replace plan metadata',
    description:
      'This endpoint replaces all existing metadata on a plan with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
    successDescription: 'Plan metadata replaced',
  })
  .input(
    z.object({ code: z.string().meta({ examples: ['startup'] }), metadata: MetadataObjectSchema }),
  )
  .output(PlanMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansCodeMetadata = os
  .route({
    method: 'DELETE',
    path: '/plans/{code}/metadata',
    tags: ['plans'],
    summary: 'Delete all plan metadata',
    description: 'This endpoint removes all metadata from a plan.',
    successDescription: 'Plan metadata deleted',
  })
  .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
  .output(PlanMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlansCodeMetadata = os
  .route({
    method: 'PATCH',
    path: '/plans/{code}/metadata',
    tags: ['plans'],
    summary: 'Merge plan metadata',
    description:
      'This endpoint merges the provided metadata with existing metadata on the plan.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
    successDescription: 'Plan metadata merged',
  })
  .input(
    z.object({ code: z.string().meta({ examples: ['startup'] }), metadata: MetadataObjectSchema }),
  )
  .output(PlanMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansCodeMetadataKey = os
  .route({
    method: 'DELETE',
    path: '/plans/{code}/metadata/{key}',
    tags: ['plans'],
    summary: 'Delete a metadata key',
    description: 'This endpoint removes a single metadata key from a plan.',
    successDescription: 'Metadata key deleted',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      key: z.string().meta({ examples: ['external_id'] }),
    }),
  )
  .output(PlanMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCodeCharges = os
  .route({
    method: 'GET',
    path: '/plans/{code}/charges',
    tags: ['plans'],
    summary: 'List all charges for a plan',
    description: 'This endpoint retrieves all charges for a specific plan.',
    successDescription: 'List of charges',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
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
    }),
  )
  .output(ChargesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlansCodeCharges = os
  .route({
    method: 'POST',
    path: '/plans/{code}/charges',
    tags: ['plans'],
    summary: 'Create a charge',
    description: 'This endpoint creates a new charge for a specific plan.',
    successDescription: 'Charge created',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge: z.intersection(
        z.intersection(ChargeInputSchema, z.any()),
        z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
              examples: [true],
            })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCodeChargesChargeCode = os
  .route({
    method: 'GET',
    path: '/plans/{code}/charges/{charge_code}',
    tags: ['plans'],
    summary: 'Retrieve a charge',
    description: 'This endpoint retrieves a specific charge for a plan.',
    successDescription: 'Charge',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
    }),
  )
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPlansCodeChargesChargeCode = os
  .route({
    method: 'PUT',
    path: '/plans/{code}/charges/{charge_code}',
    tags: ['plans'],
    summary: 'Update a charge',
    description:
      'This endpoint updates a specific charge for a plan.\n\nThe payload replaces the charge configuration: `charge_model` must be sent on every update, and `invoice_display_name` is cleared when it is left out.\n\nOnce the plan is attached to a subscription, only `invoice_display_name`, `properties`, `filters`, `tax_codes`, `applied_pricing_unit` and `accepts_target_wallet` are applied. The other fields are ignored.',
    successDescription: 'Charge updated',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      charge: z.intersection(
        ChargeInputSchema,
        z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
              examples: [true],
            })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansCodeChargesChargeCode = os
  .route({
    method: 'DELETE',
    path: '/plans/{code}/charges/{charge_code}',
    tags: ['plans'],
    summary: 'Delete a charge',
    description: 'This endpoint deletes a specific charge from a plan.',
    successDescription: 'Charge deleted',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      charge: z
        .object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'When set to `true`, the deletion will be cascaded to the children plans.',
              examples: [true],
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCodeChargesChargeCodeFilters = os
  .route({
    method: 'GET',
    path: '/plans/{code}/charges/{charge_code}/filters',
    tags: ['plans'],
    summary: 'List all filters for a charge',
    description: 'This endpoint retrieves all filters for a specific charge.',
    successDescription: 'List of charge filters',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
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
    }),
  )
  .output(ChargeFiltersPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlansCodeChargesChargeCodeFilters = os
  .route({
    method: 'POST',
    path: '/plans/{code}/charges/{charge_code}/filters',
    tags: ['plans'],
    summary: 'Create a charge filter',
    description: 'This endpoint creates a new filter for a specific charge.',
    successDescription: 'Charge filter created',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      filter: z.object({
        cascade_updates: z
          .boolean()
          .meta({
            description:
              'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
            examples: [true],
          })
          .exactOptional(),
        invoice_display_name: z
          .string()
          .nullable()
          .meta({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
            examples: ['AWS'],
          })
          .exactOptional(),
        properties: ChargePropertiesSchema.meta({
          description: 'List of all thresholds utilized for calculating the charge.',
        }).exactOptional(),
        values: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'List of possible filter values. The key and values must match one of the billable metric filters.',
            examples: [{ region: ['us-east-1'] }],
          }),
      }),
    }),
  )
  .output(ChargeFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCodeChargesChargeCodeFiltersFilterId = os
  .route({
    method: 'GET',
    path: '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
    tags: ['plans'],
    summary: 'Retrieve a charge filter',
    description: 'This endpoint retrieves a specific filter for a charge.',
    successDescription: 'Charge filter',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    }),
  )
  .output(ChargeFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPlansCodeChargesChargeCodeFiltersFilterId = os
  .route({
    method: 'PUT',
    path: '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
    tags: ['plans'],
    summary: 'Update a charge filter',
    description: 'This endpoint updates a specific filter for a charge.',
    successDescription: 'Charge filter updated',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      filter: z.object({
        cascade_updates: z
          .boolean()
          .meta({
            description:
              'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
            examples: [true],
          })
          .exactOptional(),
        invoice_display_name: z
          .string()
          .nullable()
          .meta({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
            examples: ['AWS'],
          })
          .exactOptional(),
        properties: ChargePropertiesSchema.meta({
          description: 'List of all thresholds utilized for calculating the charge.',
        }).exactOptional(),
        values: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'List of possible filter values. The key and values must match one of the billable metric filters.',
            examples: [{ region: ['us-east-1'] }],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(ChargeFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansCodeChargesChargeCodeFiltersFilterId = os
  .route({
    method: 'DELETE',
    path: '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
    tags: ['plans'],
    summary: 'Delete a charge filter',
    description: 'This endpoint deletes a specific filter from a charge.',
    successDescription: 'Charge filter deleted',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      filter: z
        .object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'When set to `true`, the deletion will be cascaded to the children plans.',
              examples: [true],
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(ChargeFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCodeFixedCharges = os
  .route({
    method: 'GET',
    path: '/plans/{code}/fixed_charges',
    tags: ['plans'],
    summary: 'List all fixed charges for a plan',
    description: 'This endpoint retrieves all fixed charges for a specific plan.',
    successDescription: 'List of fixed charges',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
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
    }),
  )
  .output(FixedChargesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlansCodeFixedCharges = os
  .route({
    method: 'POST',
    path: '/plans/{code}/fixed_charges',
    tags: ['plans'],
    summary: 'Create a fixed charge',
    description: 'This endpoint creates a new fixed charge for a specific plan.',
    successDescription: 'Fixed charge created',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      fixed_charge: z.intersection(
        z.intersection(FixedChargeInputSchema, z.any()),
        z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
              examples: [true],
            })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(FixedChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansCodeFixedChargesFixedChargeCode = os
  .route({
    method: 'GET',
    path: '/plans/{code}/fixed_charges/{fixed_charge_code}',
    tags: ['plans'],
    summary: 'Retrieve a fixed charge',
    description: 'This endpoint retrieves a specific fixed charge for a plan.',
    successDescription: 'Fixed charge',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
    }),
  )
  .output(FixedChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPlansCodeFixedChargesFixedChargeCode = os
  .route({
    method: 'PUT',
    path: '/plans/{code}/fixed_charges/{fixed_charge_code}',
    tags: ['plans'],
    summary: 'Update a fixed charge',
    description:
      'This endpoint updates a specific fixed charge for a plan.\n\nThe payload replaces the fixed charge configuration: `units` and `charge_model` must be sent on every update, and `invoice_display_name` is cleared when it is left out.\n\nOnce the plan is attached to a subscription, `code` and `charge_model` are ignored.',
    successDescription: 'Fixed charge updated',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      fixed_charge: z.intersection(
        FixedChargeInputSchema,
        z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
              examples: [true],
            })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(FixedChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansCodeFixedChargesFixedChargeCode = os
  .route({
    method: 'DELETE',
    path: '/plans/{code}/fixed_charges/{fixed_charge_code}',
    tags: ['plans'],
    summary: 'Delete a fixed charge',
    description: 'This endpoint deletes a specific fixed charge from a plan.',
    successDescription: 'Fixed charge deleted',
  })
  .input(
    z.object({
      code: z.string().meta({ examples: ['startup'] }),
      fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      fixed_charge: z
        .object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'When set to `true`, the deletion will be cascaded to the children plans.',
              examples: [true],
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(FixedChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

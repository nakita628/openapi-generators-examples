import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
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
      }),
    )
    .output(PlansPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlans: t.procedure
    .input(PlanCreateInputSchema)
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCode: t.procedure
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
                        {
                          to_value: null,
                          from_value: 11,
                          flat_amount: '0',
                          per_unit_amount: '0.4',
                        },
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
                        {
                          from_value: 101,
                          to_value: null,
                          flat_amount: '0',
                          per_unit_amount: '0.5',
                        },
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
                    description:
                      'Unique identifier of the add-on associated with this fixed charge.',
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
                        {
                          from_value: 11,
                          to_value: null,
                          per_unit_amount: '1',
                          flat_amount: '300',
                        },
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeEntitlements: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
    .output(PlanEntitlementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeEntitlements: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlansCodeEntitlements: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeEntitlementsFeatureCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
      }),
    )
    .output(PlanEntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeEntitlementsFeatureCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
      }),
    )
    .output(PlanEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
      }),
    )
    .output(PlanEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeMetadata: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(PlanMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeMetadata: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
    .output(PlanMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlansCodeMetadata: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(PlanMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeMetadataKey: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    )
    .output(PlanMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeCharges: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(ChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeCharges: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    )
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeChargesChargeCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeChargesChargeCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCodeFilters: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(ChargeFiltersPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeChargesChargeCodeFilters: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeChargesChargeCodeFiltersFilterId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeChargesChargeCodeFiltersFilterId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeFixedCharges: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(FixedChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeFixedCharges: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeFixedChargesFixedChargeCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      }),
    )
    .output(FixedChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeFixedChargesFixedChargeCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeFixedChargesFixedChargeCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlansPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlans: t.procedure
    .input(Schema.toStandardSchemaV1(PlanCreateInputSchema))
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          plan: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the plan.',
                jsonSchemaExamples: ['Startup'],
              }),
            ),
            invoice_display_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
                jsonSchemaExamples: ['Startup plan'],
              }),
            ),
            code: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
                jsonSchemaExamples: ['startup'],
              }),
            ),
            interval: Schema.optionalKey(
              Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']).annotate({
                description:
                  'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
                jsonSchemaExamples: ['monthly'],
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The description on the plan.',
                jsonSchemaExamples: ['Plan for early stage startups.'],
              }),
            ),
            amount_cents: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
                jsonSchemaExamples: [10000],
              }),
            ),
            amount_currency: Schema.optionalKey(
              CurrencySchema.annotate({
                description:
                  "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
                jsonSchemaExamples: ['USD'],
              }),
            ),
            trial_period: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description:
                  'The duration in days during which the base cost of the plan is offered for free.',
                jsonSchemaExamples: [5],
              }),
            ),
            pay_in_advance: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
                jsonSchemaExamples: [true],
              }),
            ),
            bill_charges_monthly: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
                jsonSchemaExamples: [null],
              }),
            ),
            bill_fixed_charges_monthly: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
                jsonSchemaExamples: [null],
              }),
            ),
            tax_codes: Schema.optionalKey(TaxCodesSchema),
            minimum_commitment: Schema.optionalKey(MinimumCommitmentInputSchema),
            charges: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Unique identifier of the charge created by Lago.',
                      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                    }),
                  ),
                  billable_metric_id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Unique identifier of the billable metric created by Lago.',
                      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                    }),
                  ),
                  code: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
                      jsonSchemaExamples: ['api_requests_charge'],
                    }),
                  ),
                  charge_model: Schema.optionalKey(ChargeModelEnumSchema),
                  pay_in_advance: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                  invoiceable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  regroup_paid_fees: Schema.optionalKey(
                    Schema.NullOr(Schema.Literal('invoice')).annotate({
                      description:
                        'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
                      jsonSchemaExamples: ['invoice'],
                    }),
                  ),
                  invoice_display_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                      jsonSchemaExamples: ['Setup'],
                    }),
                  ),
                  prorated: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                  min_amount_cents: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                      jsonSchemaExamples: [0],
                    }),
                  ),
                  properties: Schema.optionalKey(
                    ChargeObjectPropertiesSchema.annotate({
                      description: 'List of all thresholds utilized for calculating the charge.',
                    }),
                  ),
                  filters: Schema.optionalKey(
                    Schema.Array(ChargeFilterInputSchema).annotate({
                      description:
                        'List of filters used to apply differentiated pricing based on additional event properties.',
                    }),
                  ),
                  tax_codes: Schema.optionalKey(TaxCodesSchema),
                  applied_pricing_unit: Schema.optionalKey(
                    Schema.Struct({
                      code: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The code of the pricing unit. Only used when the charge is created by this request.',
                          jsonSchemaExamples: ['credits'],
                        }),
                      ),
                      conversion_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                          jsonSchemaExamples: ['0.5'],
                        }),
                      ),
                    }).annotate({
                      description:
                        'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
                    }),
                  ),
                  accepts_target_wallet: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                }),
              ).annotate({
                description: 'Additional usage-based charges for this plan.',
                jsonSchemaExamples: [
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
                          {
                            to_value: 10,
                            from_value: 0,
                            flat_amount: '10',
                            per_unit_amount: '0.5',
                          },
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
              }),
            ),
            fixed_charges: Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description:
                      'Unique identifier of the fixed charge created by Lago (required for updates).',
                    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  }),
                ),
                add_on_id: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description:
                      'Unique identifier of the add-on associated with this fixed charge.',
                    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  }),
                ),
                code: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
                    jsonSchemaExamples: ['setup_fee'],
                  }),
                ),
                invoice_display_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                    jsonSchemaExamples: ['Setup fee'],
                  }),
                ),
                units: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
                  description:
                    'The number of units for the fixed charge. Defaults to 0 if not provided.',
                  jsonSchemaExamples: [1],
                }),
                charge_model: Schema.optionalKey(
                  Schema.Literals(['standard', 'graduated', 'volume']).annotate({
                    description:
                      'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
                    jsonSchemaExamples: ['standard'],
                  }),
                ),
                pay_in_advance: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
                  jsonSchemaExamples: [false],
                }),
                prorated: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
                  jsonSchemaExamples: [false],
                }),
                properties: Schema.optionalKey(
                  FixedChargePropertiesSchema.annotate({
                    description:
                      'List of all thresholds utilized for calculating the fixed charge.',
                  }),
                ),
                tax_codes: Schema.optionalKey(
                  TaxCodesSchema.annotate({
                    description: 'List of taxes applied to the fixed charge.',
                  }),
                ),
                apply_units_immediately: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
                    jsonSchemaExamples: [true],
                  }),
                ),
              }),
            ).annotate({
              description: 'Additional fixed charges for this plan.',
              jsonSchemaExamples: [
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
            }),
            usage_thresholds: Schema.optionalKey(
              Schema.Array(UsageThresholdInputSchema).annotate({
                description: 'List of usage thresholds to apply to the plan.',
              }),
            ),
            cascade_updates: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
                jsonSchemaExamples: [true],
              }),
            ),
            metadata: Schema.optionalKey(MetadataInputSchema),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanEntitlementsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          entitlements: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Record(
                Schema.String,
                Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Boolean, Schema.String]),
              ).annotate({
                description:
                  'Privilege values for this feature. All privileges must exist on the feature.',
              }),
            ).annotate({
              description:
                'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
              jsonSchemaExamples: [
                { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanEntitlementsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlansCodeEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          entitlements: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Record(
                Schema.String,
                Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Boolean, Schema.String]),
              ).annotate({
                description:
                  'Privilege values for this feature. All privileges must exist on the feature.',
              }),
            ).annotate({
              description:
                'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
              jsonSchemaExamples: [
                { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanEntitlementsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeEntitlementsFeatureCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanEntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeEntitlementsFeatureCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanEntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          privilege_code: Schema.String.annotate({ jsonSchemaExamples: ['max_admins'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanEntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          metadata: MetadataObjectSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlansCodeMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          metadata: MetadataObjectSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeMetadataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          key: Schema.String.annotate({ jsonSchemaExamples: ['external_id'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeCharges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeCharges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge: (() => {
            const M0 = ChargeInputSchema
            const M1 = Schema.Unknown
            const M2 = Schema.Struct({
              cascade_updates: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
                  jsonSchemaExamples: [true],
                }),
              ),
            })
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeChargesChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          charge: (() => {
            const M0 = ChargeInputSchema
            const M1 = Schema.Struct({
              cascade_updates: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
                  jsonSchemaExamples: [true],
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeChargesChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          charge: Schema.optionalKey(
            Schema.Struct({
              cascade_updates: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When set to `true`, the deletion will be cascaded to the children plans.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCodeFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFiltersPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeChargesChargeCodeFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter: Schema.Struct({
            cascade_updates: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
                jsonSchemaExamples: [true],
              }),
            ),
            invoice_display_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
                jsonSchemaExamples: ['AWS'],
              }),
            ),
            properties: Schema.optionalKey(
              ChargePropertiesSchema.annotate({
                description: 'List of all thresholds utilized for calculating the charge.',
              }),
            ),
            values: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              description:
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              jsonSchemaExamples: [{ region: ['us-east-1'] }],
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFilterResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          filter: Schema.Struct({
            cascade_updates: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
                jsonSchemaExamples: [true],
              }),
            ),
            invoice_display_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
                jsonSchemaExamples: ['AWS'],
              }),
            ),
            properties: Schema.optionalKey(
              ChargePropertiesSchema.annotate({
                description: 'List of all thresholds utilized for calculating the charge.',
              }),
            ),
            values: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
                description:
                  'List of possible filter values. The key and values must match one of the billable metric filters.',
                jsonSchemaExamples: [{ region: ['us-east-1'] }],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          filter: Schema.optionalKey(
            Schema.Struct({
              cascade_updates: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When set to `true`, the deletion will be cascaded to the children plans.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeFixedCharges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FixedChargesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeFixedCharges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          fixed_charge: (() => {
            const M0 = FixedChargeInputSchema
            const M1 = Schema.Unknown
            const M2 = Schema.Struct({
              cascade_updates: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
                  jsonSchemaExamples: [true],
                }),
              ),
            })
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FixedChargeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeFixedChargesFixedChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FixedChargeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeFixedChargesFixedChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
          fixed_charge: (() => {
            const M0 = FixedChargeInputSchema
            const M1 = Schema.Struct({
              cascade_updates: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
                  jsonSchemaExamples: [true],
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FixedChargeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeFixedChargesFixedChargeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
          fixed_charge: Schema.optionalKey(
            Schema.Struct({
              cascade_updates: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When set to `true`, the deletion will be cascaded to the children plans.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FixedChargeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

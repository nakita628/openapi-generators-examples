import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }))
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      plan: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the plan.'),
            v.metadata({ examples: ['Startup'] }),
          ),
          invoice_display_name: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
            ),
            v.metadata({ examples: ['Startup plan'] }),
          ),
          code: v.pipe(
            v.string(),
            v.description(
              'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
            ),
            v.metadata({ examples: ['startup'] }),
          ),
          interval: v.pipe(
            v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
            v.description(
              'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
            ),
            v.metadata({ examples: ['monthly'] }),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.description('The description on the plan.'),
            v.metadata({ examples: ['Plan for early stage startups.'] }),
          ),
          amount_cents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
            ),
            v.metadata({ examples: [10000] }),
          ),
          amount_currency: v.pipe(
            CurrencySchema,
            v.description(
              "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
            ),
            v.metadata({ examples: ['USD'] }),
          ),
          trial_period: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The duration in days during which the base cost of the plan is offered for free.',
            ),
            v.metadata({ examples: [5] }),
          ),
          pay_in_advance: v.pipe(
            v.boolean(),
            v.description(
              'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
            ),
            v.metadata({ examples: [true] }),
          ),
          bill_charges_monthly: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
            ),
            v.metadata({ examples: [null] }),
          ),
          bill_fixed_charges_monthly: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
            ),
            v.metadata({ examples: [null] }),
          ),
          tax_codes: TaxCodesSchema,
          minimum_commitment: MinimumCommitmentInputSchema,
          charges: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Unique identifier of the charge created by Lago.'),
                    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                  ),
                  billable_metric_id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Unique identifier of the billable metric created by Lago.'),
                    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                  ),
                  code: v.pipe(
                    v.string(),
                    v.description(
                      'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
                    ),
                    v.metadata({ examples: ['api_requests_charge'] }),
                  ),
                  charge_model: ChargeModelEnumSchema,
                  pay_in_advance: v.pipe(
                    v.boolean(),
                    v.description(
                      'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  invoiceable: v.pipe(
                    v.boolean(),
                    v.description(
                      'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  regroup_paid_fees: v.pipe(
                    v.nullable(v.literal('invoice')),
                    v.description(
                      'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
                    ),
                    v.metadata({ examples: ['invoice'] }),
                  ),
                  invoice_display_name: v.pipe(
                    v.string(),
                    v.description(
                      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                    ),
                    v.metadata({ examples: ['Setup'] }),
                  ),
                  prorated: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  min_amount_cents: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                    ),
                    v.metadata({ examples: [0] }),
                  ),
                  properties: v.pipe(
                    ChargeObjectPropertiesSchema,
                    v.description('List of all thresholds utilized for calculating the charge.'),
                  ),
                  filters: v.pipe(
                    v.array(ChargeFilterInputSchema),
                    v.description(
                      'List of filters used to apply differentiated pricing based on additional event properties.',
                    ),
                  ),
                  tax_codes: TaxCodesSchema,
                  applied_pricing_unit: v.pipe(
                    v.partial(
                      v.object({
                        code: v.pipe(
                          v.string(),
                          v.description(
                            'The code of the pricing unit. Only used when the charge is created by this request.',
                          ),
                          v.metadata({ examples: ['credits'] }),
                        ),
                        conversion_rate: v.pipe(
                          v.string(),
                          v.description(
                            "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                          ),
                          v.metadata({ examples: ['0.5'] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
                    ),
                  ),
                  accepts_target_wallet: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                }),
              ),
            ),
            v.description('Additional usage-based charges for this plan.'),
            v.metadata({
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
            }),
          ),
          fixed_charges: v.pipe(
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description(
                      'Unique identifier of the fixed charge created by Lago (required for updates).',
                    ),
                    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                  ),
                ),
                add_on_id: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description(
                      'Unique identifier of the add-on associated with this fixed charge.',
                    ),
                    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                  ),
                ),
                code: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
                    ),
                    v.metadata({ examples: ['setup_fee'] }),
                  ),
                ),
                invoice_display_name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                    ),
                    v.metadata({ examples: ['Setup fee'] }),
                  ),
                ),
                units: v.pipe(
                  v.optional(v.number(), 0),
                  v.description(
                    'The number of units for the fixed charge. Defaults to 0 if not provided.',
                  ),
                  v.metadata({ examples: [1] }),
                ),
                charge_model: v.optional(
                  v.pipe(
                    v.picklist(['standard', 'graduated', 'volume']),
                    v.description(
                      'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
                    ),
                    v.metadata({ examples: ['standard'] }),
                  ),
                ),
                pay_in_advance: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                prorated: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                properties: v.optional(
                  v.pipe(
                    FixedChargePropertiesSchema,
                    v.description(
                      'List of all thresholds utilized for calculating the fixed charge.',
                    ),
                  ),
                ),
                tax_codes: v.optional(
                  v.pipe(
                    TaxCodesSchema,
                    v.description('List of taxes applied to the fixed charge.'),
                  ),
                ),
                apply_units_immediately: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                ),
              }),
            ),
            v.description('Additional fixed charges for this plan.'),
            v.metadata({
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
            }),
          ),
          usage_thresholds: v.pipe(
            v.array(UsageThresholdInputSchema),
            v.description('List of usage thresholds to apply to the plan.'),
          ),
          cascade_updates: v.pipe(
            v.boolean(),
            v.description(
              'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
            ),
            v.metadata({ examples: [true] }),
          ),
          metadata: MetadataInputSchema,
        }),
      ),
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
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }))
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
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }))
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      entitlements: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.record(
                v.string(),
                v.union([v.pipe(v.number(), v.integer()), v.boolean(), v.string()]),
              ),
              v.description(
                'Privilege values for this feature. All privileges must exist on the feature.',
              ),
            ),
          ),
          v.description(
            'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
          ),
          v.metadata({
            examples: [
              { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
            ],
          }),
        ),
      ),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      entitlements: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.record(
                v.string(),
                v.union([v.pipe(v.number(), v.integer()), v.boolean(), v.string()]),
              ),
              v.description(
                'Privilege values for this feature. All privileges must exist on the feature.',
              ),
            ),
          ),
          v.description(
            'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
          ),
          v.metadata({
            examples: [
              { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
            ],
          }),
        ),
      ),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      metadata: MetadataObjectSchema,
    }),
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
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }))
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      metadata: MetadataObjectSchema,
    }),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge: v.intersect([
        ChargeInputSchema,
        v.any(),
        v.partial(
          v.object({
            cascade_updates: v.pipe(
              v.boolean(),
              v.description(
                'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ]),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      charge: v.intersect([
        ChargeInputSchema,
        v.partial(
          v.object({
            cascade_updates: v.pipe(
              v.boolean(),
              v.description(
                'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ]),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      charge: v.optional(
        v.partial(
          v.object({
            cascade_updates: v.pipe(
              v.boolean(),
              v.description(
                'When set to `true`, the deletion will be cascaded to the children plans.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      filter: v.object({
        cascade_updates: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        invoice_display_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
            ),
            v.metadata({ examples: ['AWS'] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            ChargePropertiesSchema,
            v.description('List of all thresholds utilized for calculating the charge.'),
          ),
        ),
        values: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            'List of possible filter values. The key and values must match one of the billable metric filters.',
          ),
          v.metadata({ examples: [{ region: ['us-east-1'] }] }),
        ),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      filter_id: v.pipe(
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      filter_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      filter: v.partial(
        v.object({
          cascade_updates: v.pipe(
            v.boolean(),
            v.description(
              'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
            ),
            v.metadata({ examples: [true] }),
          ),
          invoice_display_name: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
            ),
            v.metadata({ examples: ['AWS'] }),
          ),
          properties: v.pipe(
            ChargePropertiesSchema,
            v.description('List of all thresholds utilized for calculating the charge.'),
          ),
          values: v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'List of possible filter values. The key and values must match one of the billable metric filters.',
            ),
            v.metadata({ examples: [{ region: ['us-east-1'] }] }),
          ),
        }),
      ),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      filter_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      filter: v.optional(
        v.partial(
          v.object({
            cascade_updates: v.pipe(
              v.boolean(),
              v.description(
                'When set to `true`, the deletion will be cascaded to the children plans.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      fixed_charge: v.intersect([
        FixedChargeInputSchema,
        v.any(),
        v.partial(
          v.object({
            cascade_updates: v.pipe(
              v.boolean(),
              v.description(
                'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ]),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      fixed_charge: v.intersect([
        FixedChargeInputSchema,
        v.partial(
          v.object({
            cascade_updates: v.pipe(
              v.boolean(),
              v.description(
                'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ]),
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
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      fixed_charge: v.optional(
        v.partial(
          v.object({
            cascade_updates: v.pipe(
              v.boolean(),
              v.description(
                'When set to `true`, the deletion will be cascaded to the children plans.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(FixedChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

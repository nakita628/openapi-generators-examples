import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ code: type('string') }))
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
    type({
      code: type('string'),
      plan: type({
        'name?': type('string').describe('The name of the plan.'),
        'invoice_display_name?': type('string | null').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        ),
        'code?': type('string').describe(
          'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
        ),
        'interval?': type("'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'").describe(
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
        ),
        'description?': type('string | null').describe('The description on the plan.'),
        'amount_cents?': type('number.integer').describe(
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        ),
        'amount_currency?': CurrencySchema.describe(
          "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
        ),
        'trial_period?': type('number | null').describe(
          'The duration in days during which the base cost of the plan is offered for free.',
        ),
        'pay_in_advance?': type('boolean').describe(
          'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
        ),
        'bill_charges_monthly?': type('boolean | null').describe(
          "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        ),
        'bill_fixed_charges_monthly?': type('boolean | null').describe(
          "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        ),
        'tax_codes?': TaxCodesSchema,
        'minimum_commitment?': MinimumCommitmentInputSchema,
        'charges?': type(
          type({
            'id?': type('string.uuid').describe('Unique identifier of the charge created by Lago.'),
            'billable_metric_id?': type('string.uuid').describe(
              'Unique identifier of the billable metric created by Lago.',
            ),
            'code?': type('string').describe(
              'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
            ),
            'charge_model?': ChargeModelEnumSchema,
            'pay_in_advance?': type('boolean').describe(
              'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
            ),
            'invoiceable?': type('boolean').describe(
              'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
            ),
            'regroup_paid_fees?': type("'invoice' | null").describe(
              'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
            ),
            'invoice_display_name?': type('string').describe(
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            ),
            'prorated?': type('boolean').describe(
              'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
            ),
            'min_amount_cents?': type('number.integer').describe(
              'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
            ),
            'properties?': ChargeObjectPropertiesSchema.describe(
              'List of all thresholds utilized for calculating the charge.',
            ),
            'filters?': type(ChargeFilterInputSchema)
              .array()
              .describe(
                'List of filters used to apply differentiated pricing based on additional event properties.',
              ),
            'tax_codes?': TaxCodesSchema,
            'applied_pricing_unit?': type({
              'code?': type('string').describe(
                'The code of the pricing unit. Only used when the charge is created by this request.',
              ),
              'conversion_rate?': type('string').describe(
                "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
              ),
            }).describe(
              'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
            ),
            'accepts_target_wallet?': type('boolean | null').describe(
              'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
            ),
          }),
        )
          .array()
          .describe('Additional usage-based charges for this plan.'),
        'fixed_charges?': type(
          type({
            'id?': type('string.uuid').describe(
              'Unique identifier of the fixed charge created by Lago (required for updates).',
            ),
            'add_on_id?': type('string.uuid').describe(
              'Unique identifier of the add-on associated with this fixed charge.',
            ),
            'code?': type('string').describe(
              'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
            ),
            'invoice_display_name?': type('string').describe(
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            ),
            'units?': type('number').describe(
              'The number of units for the fixed charge. Defaults to 0 if not provided.',
            ),
            'charge_model?': type("'standard' | 'graduated' | 'volume'").describe(
              'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
            ),
            'pay_in_advance?': type('boolean').describe(
              'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
            ),
            'prorated?': type('boolean').describe(
              'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
            ),
            'properties?': FixedChargePropertiesSchema.describe(
              'List of all thresholds utilized for calculating the fixed charge.',
            ),
            'tax_codes?': TaxCodesSchema.describe('List of taxes applied to the fixed charge.'),
            'apply_units_immediately?': type('boolean').describe(
              'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
            ),
          }),
        )
          .array()
          .describe('Additional fixed charges for this plan.'),
        'usage_thresholds?': type(UsageThresholdInputSchema)
          .array()
          .describe('List of usage thresholds to apply to the plan.'),
        'cascade_updates?': type('boolean').describe(
          'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
        ),
        'metadata?': MetadataInputSchema,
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
  .input(type({ code: type('string') }))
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
  .input(type({ code: type('string') }))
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
    type({
      code: type('string'),
      'entitlements?': type({
        '[string]': type({ '[string]': 'number.integer | boolean | string' }).describe(
          'Privilege values for this feature. All privileges must exist on the feature.',
        ),
      }).describe(
        'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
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
    type({
      code: type('string'),
      'entitlements?': type({
        '[string]': type({ '[string]': 'number.integer | boolean | string' }).describe(
          'Privilege values for this feature. All privileges must exist on the feature.',
        ),
      }).describe(
        'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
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
  .input(type({ code: type('string'), feature_code: type('string') }))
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
  .input(type({ code: type('string'), feature_code: type('string') }))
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
    type({ code: type('string'), feature_code: type('string'), privilege_code: type('string') }),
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
  .input(type({ code: type('string'), metadata: MetadataObjectSchema }))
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
  .input(type({ code: type('string') }))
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
  .input(type({ code: type('string'), metadata: MetadataObjectSchema }))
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
  .input(type({ code: type('string'), key: type('string') }))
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
    type({
      code: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      code: type('string'),
      charge: type(type(ChargeInputSchema).and('unknown')).and(
        type({
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
          ),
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
  .input(type({ code: type('string'), charge_code: type('string') }))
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
    type({
      code: type('string'),
      charge_code: type('string'),
      charge: type(ChargeInputSchema).and(
        type({
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          ),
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
    type({
      code: type('string'),
      charge_code: type('string'),
      'charge?': type({
        'cascade_updates?': type('boolean').describe(
          'When set to `true`, the deletion will be cascaded to the children plans.',
        ),
      }),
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
    type({
      code: type('string'),
      charge_code: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      code: type('string'),
      charge_code: type('string'),
      filter: type({
        'cascade_updates?': type('boolean').describe(
          'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        ),
        'invoice_display_name?': type('string | null').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        ),
        'properties?': ChargePropertiesSchema.describe(
          'List of all thresholds utilized for calculating the charge.',
        ),
        values: type({ '[string]': 'string[]' }).describe(
          'List of possible filter values. The key and values must match one of the billable metric filters.',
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
    type({ code: type('string'), charge_code: type('string'), filter_id: type('string.uuid') }),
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
    type({
      code: type('string'),
      charge_code: type('string'),
      filter_id: type('string.uuid'),
      filter: type({
        'cascade_updates?': type('boolean').describe(
          'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        ),
        'invoice_display_name?': type('string | null').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        ),
        'properties?': ChargePropertiesSchema.describe(
          'List of all thresholds utilized for calculating the charge.',
        ),
        'values?': type({ '[string]': 'string[]' }).describe(
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        ),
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
    type({
      code: type('string'),
      charge_code: type('string'),
      filter_id: type('string.uuid'),
      'filter?': type({
        'cascade_updates?': type('boolean').describe(
          'When set to `true`, the deletion will be cascaded to the children plans.',
        ),
      }),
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
    type({
      code: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      code: type('string'),
      fixed_charge: type(type(FixedChargeInputSchema).and('unknown')).and(
        type({
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
          ),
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
  .input(type({ code: type('string'), fixed_charge_code: type('string') }))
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
    type({
      code: type('string'),
      fixed_charge_code: type('string'),
      fixed_charge: type(FixedChargeInputSchema).and(
        type({
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          ),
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
    type({
      code: type('string'),
      fixed_charge_code: type('string'),
      'fixed_charge?': type({
        'cascade_updates?': type('boolean').describe(
          'When set to `true`, the deletion will be cascaded to the children plans.',
        ),
      }),
    }),
  )
  .output(FixedChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

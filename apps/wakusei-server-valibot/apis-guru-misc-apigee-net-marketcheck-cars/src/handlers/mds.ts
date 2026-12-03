import { os } from '@orpc/server'
import * as v from 'valibot'
import { MdsSchema } from '../components'

export const getMdsCar = os
  .route({
    method: 'GET',
    path: '/mds/car',
    tags: ['Cars Market API'],
    summary: 'Market Days Supply',
    description: 'Get the basic information on specifications for a car identified by a valid VIN',
    successDescription: 'Provides Market Days supply for year make model or trim combination',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      vin: v.optional(v.pipe(v.string(), v.minCodePoints(10))),
      exact: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      zip: v.optional(v.string()),
      msa_code: v.optional(v.string()),
      debug: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_sold: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US')),
      state: v.optional(v.string()),
      city: v.optional(v.string()),
      ymmt: v.optional(v.string()),
      car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
      lease_term: v.optional(v.string()),
      lease_down_payment: v.optional(v.string()),
      lease_emp: v.optional(v.string()),
      finance_loan_term: v.optional(v.string()),
      finance_loan_apr: v.optional(v.string()),
      finance_emp: v.optional(v.string()),
      finance_down_payment: v.optional(v.string()),
      finance_down_payment_per: v.optional(v.string()),
      carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
      carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
      year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
      make: v.optional(v.string()),
      model: v.optional(v.string()),
      trim: v.optional(v.string()),
      dealer_id: v.optional(v.string()),
      source: v.optional(v.string()),
      body_type: v.optional(v.string()),
      body_subtype: v.optional(v.string()),
      vehicle_type: v.optional(v.string()),
      cylinders: v.optional(v.string()),
      transmission: v.optional(v.string()),
      doors: v.optional(v.string()),
      drivetrain: v.optional(v.string()),
      exterior_color: v.optional(v.string()),
      interior_color: v.optional(v.string()),
      base_exterior_color: v.optional(v.string()),
      base_interior_color: v.optional(v.string()),
      engine: v.optional(v.string()),
      engine_size: v.optional(v.string()),
      engine_aspiration: v.optional(v.string()),
      engine_block: v.optional(v.string()),
      highway_mpg_range: v.optional(v.string()),
      city_mpg_range: v.optional(v.string()),
      miles_range: v.optional(v.string()),
      price_range: v.optional(v.string()),
      msrp_range: v.optional(v.string()),
      dom_range: v.optional(v.string()),
      dealership_group_name: v.optional(v.string()),
      dom_active_range: v.optional(v.string()),
      dom_180_range: v.optional(v.string()),
      fuel_type: v.optional(v.string()),
      dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
      engine_size_range: v.optional(v.string()),
    }),
  )
  .output(MdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

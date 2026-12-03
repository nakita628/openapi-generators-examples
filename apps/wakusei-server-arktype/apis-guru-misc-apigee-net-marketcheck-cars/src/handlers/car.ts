import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

export const getCarDealerInventoryActive = os
  .route({
    method: 'GET',
    path: '/car/dealer/inventory/active',
    tags: ['Car Search'],
    summary: 'Get dealers active inventory',
    description: 'Get dealers active inventory',
    successDescription: 'List of all cars listings matching the search & filter criteria',
  })
  .input(
    type({
      'api_key?': type('string'),
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': type('string'),
      'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lease_term?': type('string'),
      'lease_down_payment?': type('string'),
      'lease_emp?': type('string'),
      'finance_loan_term?': type('string'),
      'finance_loan_apr?': type('string'),
      'finance_emp?': type('string'),
      'finance_down_payment?': type('string'),
      'finance_down_payment_per?': type('string'),
      'car_type?': type("'new' | 'used' | 'certified'"),
      'carfax_1_owner?': type("'true' | 'false'"),
      'carfax_clean_title?': type("'true' | 'false'"),
      'year_range?': type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'dealer_id?': type('string'),
      'vin?': type('string'),
      'source?': type('string'),
      'body_type?': type('string'),
      'body_subtype?': type('string'),
      'vehicle_type?': type('string'),
      'vins?': type('string'),
      'taxonomy_vins?': type('string'),
      'mm?': type('string'),
      'ymm?': type('string'),
      'ymmt?': type('string'),
      'match?': type('string'),
      'cylinders?': type('string'),
      'transmission?': type('string'),
      'doors?': type('string'),
      'drivetrain?': type('string'),
      'exterior_color?': type('string'),
      'interior_color?': type('string'),
      'base_exterior_color?': type('string'),
      'base_interior_color?': type('string'),
      'engine?': type('string'),
      'engine_size?': type('string'),
      'engine_aspiration?': type('string'),
      'engine_block?': type('string'),
      'highway_mpg_range?': type('string'),
      'city_mpg_range?': type('string'),
      'miles_range?': type('string'),
      'price_range?': type('string'),
      'msrp_range?': type('string'),
      'dom_range?': type('string'),
      'sort_by?': type('string'),
      'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'msa_code?': type('string'),
      'facets?': type('string'),
      'range_facets?': type('string'),
      'facet_sort?': type("'count' | 'index'"),
      'stats?': type('string'),
      'country?': type("'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'"),
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('string'),
      'city?': type('string'),
      'dealer_name?': type('string'),
      'dealership_group_name?': type('string'),
      'trim_o?': type('string'),
      'trim_r?': type('string'),
      'dom_active_range?': type('string'),
      'dom_180_range?': type('string'),
      'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fuel_type?': type('string'),
      'dealer_type?': type("'franchise' | 'independent'"),
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stock_no?': type('string'),
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
      'first_seen_at_source_range?': type('string'),
      'first_seen_at_mc_range?': type('string'),
      'last_seen_days?': type('string'),
      'first_seen_days?': type('string'),
      'first_seen_at_source_days?': type('string'),
      'first_seen_at_mc_days?': type('string'),
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'inventory_count_range?': type('string'),
      'in_transit?': type("'true' | 'false'"),
      'seating_capacity?': type('string'),
      'engine_size_range?': type('string'),
      'powertrain_type?': type('string'),
      'min_photo_links?': type('string'),
      'min_photo_links_cached?': type('string'),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCarRecallVin = os
  .route({
    method: 'GET',
    path: '/car/recall/{vin}',
    tags: ['Recall Search'],
    summary: 'Recall info by vin',
    description: 'Get a particular recall information for a vin',
    successDescription: 'Reacll info for the given vin',
  })
  .input(
    type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
      'api_key?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

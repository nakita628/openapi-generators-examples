import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CarRankResponseSchema,
  HeavyEquipmentsSearchResponseSchema,
  MotorcycleSearchResponseSchema,
  RVSearchResponseSchema,
  SearchAutoCompleteResponseSchema,
  SearchResponseSchema,
  UKRVSearchResponseSchema,
  UKSearchResponseSchema,
} from '../components'

export const getSearchCarActive = os
  .route({
    method: 'GET',
    path: '/search/car/active',
    tags: ['Car Search'],
    summary: 'Gets active car listings for the given search criteria',
    description:
      'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active cars from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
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
      'vin?': type('string'),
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
      'source?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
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
      'dealer_id?': type('string'),
      'exclude_dealer_ids?': type('string'),
      'exclude_sources?': type('string'),
      'in_transit?': type("'true' | 'false'"),
      'seating_capacity?': type('string'),
      'powertrain_type?': type('string'),
      'price_change?': type("'positive' | 'negative'"),
      'price_change_range?': type('string'),
      'active_inventory_date_range?': type('string'),
      'engine_size_range?': type('string'),
      'high_value_features?': type('string'),
      'min_photo_links?': type('string'),
      'min_photo_links_cached?': type('string'),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchCarActiveRank = os
  .route({
    method: 'POST',
    path: '/search/car/active/rank',
    tags: ['Rank Car Listings'],
    summary: 'Compute relative rank for car listings.',
    description:
      'Computer rank for car listings based on inputs provided.Weights for ranking parameters can also be provided.',
    successDescription: 'Rank listings based on inputs provided.',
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
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'vin?': type('string'),
      'body_type?': type('string'),
      'body_subtype?': type('string'),
      'vehicle_type?': type('string'),
      'vins?': type('string'),
      'taxonomy_vins?': type('string'),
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
      'inventory_type?': type("'used' | 'new'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'listing_ids?': type(type('string').describe('MC active listing id')).array(),
      'ranking_criteria?': type({}),
    }),
  )
  .output(CarRankResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchCarActiveRankListings = os
  .route({
    method: 'POST',
    path: '/search/car/active/rank/listings',
    tags: ['Rank Car Listings'],
    summary: 'Compute relative rank for car listings.',
    description:
      'Computer rank for car listings based on inputs provided.Weights for ranking parameters can also be provided.',
    successDescription: 'Rank listings based on inputs provided.',
  })
  .input(
    type({
      'api_key?': type('string'),
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'listing_ids?': type(type('string').describe('MC active listing id')).array(),
      'ranking_criteria?': type({}),
    }),
  )
  .output(CarRankResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchCarAuctionActive = os
  .route({
    method: 'GET',
    path: '/search/car/auction/active',
    tags: ['Car Search'],
    summary: 'Gets active auction car listings for the given search criteria',
    description:
      'This API produces a list of currently active auction cars from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
    successDescription: 'List of all auction cars listings matching the search & filter criteria',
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
      'vin?': type('string'),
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
      'source?': type('string'),
      'dealer_id?': type('string'),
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
      'exclude_dealer_ids?': type('string'),
      'exclude_sources?': type('string'),
      'in_transit?': type("'true' | 'false'"),
      'title_type?': type("'clean' | 'salvage'"),
      'seating_capacity?': type('string'),
      'engine_size_range?': type('string'),
      'min_photo_links?': type('string'),
      'min_photo_links_cached?': type('string'),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchCarAutoComplete = os
  .route({
    method: 'GET',
    path: '/search/car/auto-complete',
    tags: ['Car Search'],
    summary: 'API for auto-completion of inputs',
    description: 'Auto-complete the inputs of your end users',
    successDescription: 'Unique terms available in given field for auto completion',
  })
  .input(
    type({
      'api_key?': type('string'),
      field: type.enumerated(
        'ymm',
        'mm',
        'make',
        'model',
        'trim',
        'body_type',
        'body_subtype',
        'vehicle_type',
        'transmission',
        'drivetrain',
        'fuel_type',
        'exterior_color',
        'interior_color',
        'engine',
        'engine_size',
        'engine_block',
        'state',
        'city',
      ),
      input: type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'body_type?': type('string'),
      'body_subtype?': type('string'),
      'vehicle_type?': type('string'),
      'transmission?': type('string'),
      'drivetrain?': type('string'),
      'fuel_type?': type('string'),
      'exterior_color?': type('string'),
      'interior_color?': type('string'),
      'engine?': type('string'),
      'engine_size?': type('string'),
      'engine_block?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'source?': type('string'),
      'dealer_id?': type('string'),
      'country?': type("'US' | 'CA' | 'us' | 'ca'"),
      'car_type?': type("'new' | 'used'"),
      'include_non_vin_listings?': type("'true' | 'false'"),
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': type("'index' | 'count'"),
      'seller_type?': type('string'),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': type('string'),
      'inventory_count_range?': type('string'),
      'exclude_dealer_ids?': type('string'),
      'exclude_sources?': type('string'),
      'in_transit?': type("'true' | 'false'"),
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(SearchAutoCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchCarFsboActive = os
  .route({
    method: 'GET',
    path: '/search/car/fsbo/active',
    tags: ['Car Search'],
    summary: 'Gets active private party car listings for the given search criteria',
    description:
      'This API produces a list of currently active FSBO cars from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
    successDescription: 'List of all FSBO cars listings matching the search & filter criteria',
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
      'vin?': type('string'),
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
      'source?': type('string'),
      'dealer_id?': type('string'),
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
      'exclude_dealer_ids?': type('string'),
      'exclude_sources?': type('string'),
      'exclude_dealer_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'in_transit?': type("'true' | 'false'"),
      'seating_capacity?': type('string'),
      'engine_size_range?': type('string'),
      'min_photo_links?': type('string'),
      'min_photo_links_cached?': type('string'),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchCarIncentiveOem = os
  .route({
    method: 'GET',
    path: '/search/car/incentive/oem',
    tags: ['OEM Incentive Search'],
    summary: 'Gets oem incentive listings for the given search criteria',
    description:
      'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active oem incentive from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
    successDescription: 'List of all oem incentive listings matching the search & filter criteria',
  })
  .input(
    type({
      'api_key?': type('string'),
      'offer_type?': type("'lease' | 'finance' | 'cash'"),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'msrp?': type('string'),
      'apr?': type('string'),
      'monthly?': type('string'),
      'monthly_per_thousand?': type('string'),
      'down_payment?': type('string'),
      'due_at_signing?': type('string'),
      'security_deposit?': type('string'),
      'disposition_fee?': type('string'),
      'acquisition_fee?': type('string'),
      'duration?': type('string'),
      'dealer_contribution?': type('string'),
      'mileage_charge?': type('string'),
      'mileage_charge_limit?': type('string'),
      'cashback_amount?': type('string'),
      'cashback_target_group?': type('string'),
      'lease_end_purchase_option?': type('string'),
      'net_capitalised_cost?': type('string'),
      'gross_capitalised_cost?': type('string'),
      'total_monthly_payment?': type('string'),
      'zip?': type('string'),
      'city?': type('string'),
      'state?': type('string'),
      'country?': type("'US' | 'CA' | 'us' | 'ca'"),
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
      'search_text?': type('string'),
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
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
      'facets?': type('string'),
      'range_facets?': type('string'),
      'facet_sort?': type("'count' | 'index'"),
      'stats?': type('string'),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchCarRecents = os
  .route({
    method: 'GET',
    path: '/search/car/recents',
    tags: ['Car Search'],
    summary: 'Gets Recent car listings for the given search criteria',
    description:
      'This API produces a list of recently active (past 90 days) cars from the market for the given search criteria',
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
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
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
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
      'first_seen_at_source_range?': type('string'),
      'first_seen_at_mc_range?': type('string'),
      'last_seen_days?': type('string'),
      'first_seen_days?': type('string'),
      'first_seen_at_source_days?': type('string'),
      'first_seen_at_mc_days?': type('string'),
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
      'msa_code?': type('string'),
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
      'sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'expired?': type("'true' | 'false'"),
      'exclude_dealer_ids?': type('string'),
      'exclude_sources?': type('string'),
      'in_transit?': type("'true' | 'false'"),
      'seating_capacity?': type('string'),
      'active_inventory_date_range?': type('string'),
      'engine_size_range?': type('string'),
      'price_change_range?': type('string'),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchCarUkActive = os
  .route({
    method: 'GET',
    path: '/search/car/uk/active',
    tags: ['Car Search'],
    summary: 'Gets active car listings in UK for the given search criteria',
    description: 'Search cars for sale in UK',
    successDescription: 'List of all cars listings matching the search & filter criteria',
  })
  .input(
    type({
      'api_key?': type('string'),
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
      'postal_code?': type('string'),
      'zip?': type('string'),
      'car_type?': type("'new' | 'used'"),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'year_range?': type('string'),
      'make?': type('string'),
      'model?': type('string'),
      'variant?': type('string'),
      'trim?': type('string'),
      'vin?': type('string'),
      'body_type?': type('string'),
      'ymmt?': type('string'),
      'transmission?': type('string'),
      'doors?': type('string'),
      'drivetrain?': type('string'),
      'exterior_color?': type('string'),
      'interior_color?': type('string'),
      'engine?': type('string'),
      'miles_range?': type('string'),
      'price_range?': type('string'),
      'msrp_range?': type('string'),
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
      'msa_code?': type('string'),
      'facets?': type('string'),
      'range_facets?': type('string'),
      'facet_sort?': type("'count' | 'index'"),
      'stats?': type('string'),
      'country?': type("'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'"),
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'county?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'fuel_type?': type('string'),
      'stock_no?': type('string'),
      'dom_range?': type('string'),
      'dom_active_range?': type('string'),
      'dom_180_range?': type('string'),
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
      'first_seen_at_source_range?': type('string'),
      'first_seen_at_mc_range?': type('string'),
      'last_seen_days?': type('string'),
      'first_seen_days?': type('string'),
      'first_seen_at_source_days?': type('string'),
      'first_seen_at_mc_days?': type('string'),
      'co2_emissions?': type('string'),
      'insurance_group?': type('string'),
      'vehicle_registration_mark?': type('string'),
      'vehicle_registration_date_range?': type('string'),
      'num_owners?': type('string'),
      'inventory_count_range?': type('string'),
      'source?': type('string'),
      'dealer_id?': type('string'),
      'exclude_sources?': type('string'),
      'exclude_dealer_ids?': type('string'),
      'in_transit?': type("'true' | 'false'"),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'cylinders?': type('string'),
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'base_exterior_color?': type('string'),
      'base_interior_color?': type('string'),
      'write_off_category?': type('string'),
      'exclude_write_off_category?': type('string'),
      'fca_status?': type('string'),
      'seating_capacity?': type('string'),
      'vrm?': type('string'),
      'powertrain_type?': type('string'),
      'client_filters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'boost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'car_location_seller_name?': type('string'),
      'car_location_street?': type('string'),
      'car_location_city?': type('string'),
      'car_location_county?': type('string'),
      'car_location_zip?': type('string'),
      'car_location_latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'car_location_longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_change?': type("'positive' | 'negative'"),
      'price_change_range?': type('string'),
      'active_inventory_date_range?': type('string'),
      'engine_size?': type('string'),
      'engine_size_range?': type('string'),
      'uvc_id?': type('string'),
      'highway_mpg_range?': type('string'),
      'city_mpg_range?': type('string'),
      'combined_mpg_range?': type('string'),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_photo_links?': type('string'),
      'min_photo_links_cached?': type('string'),
    }),
  )
  .output(UKSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchCarUkRecents = os
  .route({
    method: 'GET',
    path: '/search/car/uk/recents',
    tags: ['Car Search'],
    summary: 'Gets Recent UK car listings for the given search criteria',
    description:
      'This API produces a list of recently active (past 90 days) cars from the market for the given search criteria',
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
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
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
      'combined_mpg_range?': type('string'),
      'miles_range?': type('string'),
      'price_range?': type('string'),
      'msrp_range?': type('string'),
      'dom_range?': type('string'),
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
      'first_seen_at_source_range?': type('string'),
      'first_seen_at_mc_range?': type('string'),
      'last_seen_days?': type('string'),
      'first_seen_days?': type('string'),
      'first_seen_at_source_days?': type('string'),
      'first_seen_at_mc_days?': type('string'),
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
      'facets?': type('string'),
      'range_facets?': type('string'),
      'facet_sort?': type("'count' | 'index'"),
      'stats?': type('string'),
      'country?': type("'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'"),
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
      'msa_code?': type('string'),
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
      'sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'expired?': type("'true' | 'false'"),
      'exclude_dealer_ids?': type('string'),
      'exclude_sources?': type('string'),
      'in_transit?': type("'true' | 'false'"),
      'seating_capacity?': type('string'),
      'insurance_group?': type('string'),
      'vrm?': type('string'),
      'num_owners?': type('string'),
      'variant?': type('string'),
      'postal_code?': type('string'),
      'write_off_category?': type('string'),
      'fca_status?': type('string'),
      'active_inventory_date_range?': type('string'),
      'engine_size_range?': type('string'),
      'price_change_range?': type('string'),
    }),
  )
  .output(UKSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchHeavyEquipmentActive = os
  .route({
    method: 'GET',
    path: '/search/heavy-equipment/active',
    tags: ['Heavy Equipment Search'],
    summary: 'Gets active heavy equipment listings for the given search criteria',
    description:
      'This endpoint provides search on heavy equipment inventory. This API produces a list of currently active heavy equipments from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search heavy equipments around a given geo-point within a given radius \n2. Search heavy equipments for a specific year / make / model or combination of these \n3. Search heavy equipments matching multiple year, make, model combinatins in the same search request\n4. Filter results by most heavy equipment specification attributes\n5. Filter heavy equipments within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search heavy equipments for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
    successDescription:
      'List of all heavy equipment listings matching the search & filter criteria',
  })
  .input(
    type({
      'api_key?': type('string'),
      'price_range?': type('string'),
      'miles_range?': type('string'),
      'msrp_range?': type('string'),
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
      'search_text?': type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'vin?': type('string'),
      'inventory_type?': type("'used' | 'new'"),
      'stock_no?': type('string'),
      'source?': type('string'),
      'dealer_name?': type('string'),
      'dealer_id?': type('string'),
      'exterior_color?': type('string'),
      'interior_color?': type('string'),
      'engine?': type('string'),
      'fuel_type?': type('string'),
      'transmission?': type('string'),
      'drivetrain?': type('string'),
      'body_type?': type('string'),
      'category?': type('string'),
      'sub_category?': type('string'),
      'hours_used_range?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'zip?': type('string'),
      'msa_code?': type('string'),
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
      'facets?': type('string'),
      'range_facets?': type('string'),
      'facet_sort?': type("'count' | 'index'"),
      'stats?': type('string'),
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
      'last_seen_days?': type('string'),
      'first_seen_days?': type('string'),
    }),
  )
  .output(HeavyEquipmentsSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchHeavyEquipmentAutoComplete = os
  .route({
    method: 'GET',
    path: '/search/heavy-equipment/auto-complete',
    tags: ['Heavy Equipment Search'],
    summary: 'API for auto-completion of inputs',
    description: 'Auto-complete the inputs of your end users',
    successDescription: 'Unique terms available in given field for auto completion',
  })
  .input(
    type({
      'api_key?': type('string'),
      field: type(
        "'make' | 'model' | 'trim' | 'body_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'exterior_color' | 'interior_color' | 'engine' | 'category' | 'sub_category' | 'state' | 'city'",
      ),
      input: type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'body_type?': type('string'),
      'vehicle_type?': type('string'),
      'transmission?': type('string'),
      'drivetrain?': type('string'),
      'fuel_type?': type('string'),
      'color?': type('string'),
      'engine?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'inventory_type?': type("'used' | 'new'"),
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': type("'index' | 'count'"),
      'seller_type?': type('string'),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': type('string'),
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(SearchAutoCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchMotorcycleActive = os
  .route({
    method: 'GET',
    path: '/search/motorcycle/active',
    tags: ['Motorcycle Search'],
    summary: 'Gets active motorcycle listings for the given search criteria',
    description:
      'This endpoint provides search on motorcycle inventory. This API produces a list of currently active motorcycles from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search motorcycles around a given geo-point within a given radius \n2. Search motorcycles for a specific year / make / model or combination of these \n3. Search motorcycles matching multiple year, make, model combinatins in the same search request\n4. Filter results by most motorcycle specification attributes\n5. Search for similar motorcycles by VIN or Taxonomy VIN \n6. Filter motorcycles within a given price / miles range\n7. Specify a sort order for the results on price / miles / listed date \n8. Search motorcycles for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles for your search',
    successDescription: 'List of all motorcycles listings matching the search & filter criteria',
  })
  .input(
    type({
      'api_key?': type('string'),
      'price_range?': type('string'),
      'miles_range?': type('string'),
      'msrp_range?': type('string'),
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
      'search_text?': type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'vin?': type('string'),
      'taxonomy_vin?': type('string'),
      'inventory_type?': type("'used' | 'new'"),
      'stock_no?': type('string'),
      'source?': type('string'),
      'dealer_id?': type('string'),
      'color?': type('string'),
      'body_type?': type('string'),
      'vehicle_type?': type('string'),
      'cylinders?': type('string'),
      'drivetrain?': type('string'),
      'engine?': type('string'),
      'fuel_type?': type('string'),
      'transmission?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'zip?': type('string'),
      'msa_code?': type('string'),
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
      'facets?': type('string'),
      'range_facets?': type('string'),
      'facet_sort?': type("'count' | 'index'"),
      'stats?': type('string'),
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
      'last_seen_days?': type('string'),
      'first_seen_days?': type('string'),
    }),
  )
  .output(MotorcycleSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchMotorcycleAutoComplete = os
  .route({
    method: 'GET',
    path: '/search/motorcycle/auto-complete',
    tags: ['Motorcycle Search'],
    summary: 'API for auto-completion of inputs',
    description: 'Auto-complete the inputs of your end users',
    successDescription: 'Unique terms available in given field for auto completion',
  })
  .input(
    type({
      'api_key?': type('string'),
      field: type(
        "'make' | 'model' | 'trim' | 'body_type' | 'vehicle_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'color' | 'engine' | 'state' | 'city'",
      ),
      input: type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'body_type?': type('string'),
      'vehicle_type?': type('string'),
      'transmission?': type('string'),
      'drivetrain?': type('string'),
      'fuel_type?': type('string'),
      'color?': type('string'),
      'engine?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'inventory_type?': type("'used' | 'new'"),
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': type("'index' | 'count'"),
      'seller_type?': type('string'),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': type('string'),
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(SearchAutoCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchRvActive = os
  .route({
    method: 'GET',
    path: '/search/rv/active',
    tags: ['RV Search'],
    summary: 'Gets active RV listings for the given search criteria',
    description:
      'This endpoint provides search on RV inventory. This API produces a list of currently active RV from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search RV around a given geo-point within a given radius \n2. Search RV for a specific year / make / model or combination of these \n3. Search RV matching multiple year, make, model combinatins in the same search request\n4. Filter results by most RV specification attributes\n5. Filter RV within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search RV for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
    successDescription: 'List of all RV listings matching the search & filter criteria',
  })
  .input(
    type({
      'api_key?': type('string'),
      'price_range?': type('string'),
      'miles_range?': type('string'),
      'msrp_range?': type('string'),
      'year_range?': type('string'),
      'search_text?': type('string'),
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
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'model_o?': type('string'),
      'vin?': type('string'),
      'inventory_type?': type("'used' | 'new'"),
      'stock_no?': type('string'),
      'source?': type('string'),
      'dealer_name?': type('string'),
      'dealer_id?': type('string'),
      'exterior_color?': type('string'),
      'interior_color?': type('string'),
      'engine?': type('string'),
      'fuel_type?': type('string'),
      'transmission?': type('string'),
      'class?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'zip?': type('string'),
      'msa_code?': type('string'),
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
      'facets?': type('string'),
      'range_facets?': type('string'),
      'facet_sort?': type("'count' | 'index'"),
      'stats?': type('string'),
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
      'last_seen_days?': type('string'),
      'first_seen_days?': type('string'),
      'slideouts?': type('string'),
      'length_range?': type('string'),
      'length?': type('string'),
      'base_exterior_color?': type('string'),
      'base_interior_color?': type('string'),
      'seating_capacity?': type('string'),
      'fresh_water_capacity?': type('string'),
      'sleeps?': type('string'),
      'cylinders?': type('string'),
      'number_of_awnings?': type('string'),
      'doors?': type('string'),
      'gvwr?': type('string'),
    }),
  )
  .output(RVSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchRvAutoComplete = os
  .route({
    method: 'GET',
    path: '/search/rv/auto-complete',
    tags: ['RV Search'],
    summary: 'API for auto-completion of inputs',
    description: 'Auto-complete the inputs of your end users',
    successDescription: 'Unique terms available in given field for auto completion',
  })
  .input(
    type({
      'api_key?': type('string'),
      field: type(
        "'make' | 'model' | 'trim' | 'class' | 'transmission' | 'fuel_type' | 'exterior_color' | 'interior_color' | 'engine' | 'state' | 'city'",
      ),
      input: type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'body_type?': type('string'),
      'vehicle_type?': type('string'),
      'transmission?': type('string'),
      'drivetrain?': type('string'),
      'fuel_type?': type('string'),
      'color?': type('string'),
      'engine?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'inventory_type?': type("'used' | 'new'"),
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': type("'index' | 'count'"),
      'seller_type?': type('string'),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': type('string'),
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(SearchAutoCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchRvUkActive = os
  .route({
    method: 'GET',
    path: '/search/rv/uk/active',
    tags: ['RV Search'],
    summary: 'Gets active RV listings for the given search criteria',
    description:
      'This endpoint provides search on RV inventory. This API produces a list of currently active RV from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search RV around a given geo-point within a given radius \n2. Search RV for a specific year / make / model or combination of these \n3. Search RV matching multiple year, make, model combinatins in the same search request\n4. Filter results by most RV specification attributes\n5. Filter RV within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search RV for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
    successDescription: 'List of all RV listings matching the search & filter criteria',
  })
  .input(
    type({
      'api_key?': type('string'),
      'price_range?': type('string'),
      'miles_range?': type('string'),
      'msrp_range?': type('string'),
      'year_range?': type('string'),
      'search_text?': type('string'),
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
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'vin?': type('string'),
      'source?': type('string'),
      'dealer_name?': type('string'),
      'dealer_id?': type('string'),
      'exterior_color?': type('string'),
      'interior_color?': type('string'),
      'engine_size?': type('string'),
      'fuel_type?': type('string'),
      'category?': type('string'),
      'state?': type('string'),
      'city?': type('string'),
      'county?': type('string'),
      'postal_code?': type('string'),
      'zip?': type('string'),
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
      'facets?': type('string'),
      'range_facets?': type('string'),
      'facet_sort?': type("'count' | 'index'"),
      'stats?': type('string'),
      'last_seen_range?': type('string'),
      'first_seen_range?': type('string'),
      'last_seen_days?': type('string'),
      'first_seen_days?': type('string'),
      'base_exterior_color?': type('string'),
      'base_interior_color?': type('string'),
      'seating_capacity?': type('string'),
      'cylinders?': type('string'),
      'doors?': type('string'),
      'mtplm?': type('string'),
      'sub_category?': type('string'),
      'availability_status?': type('string'),
      'berths?': type('string'),
      'inventory_type?': type("'used' | 'new'"),
      'width_range?': type('string'),
      'exterior_length_range?': type('string'),
      'interior_length_range?': type('string'),
      'drive_type?': type('string'),
      'steering?': type('string'),
      'chassis?': type('string'),
      'transmission?': type('string'),
    }),
  )
  .output(UKRVSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

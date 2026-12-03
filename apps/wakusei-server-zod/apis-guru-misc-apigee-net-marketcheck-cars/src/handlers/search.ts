import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      api_key: z.string().exactOptional(),
      append_api_key: z.stringbool().default(true).exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      include_lease: z.stringbool().exactOptional(),
      include_finance: z.stringbool().exactOptional(),
      lease_term: z.string().exactOptional(),
      lease_down_payment: z.string().exactOptional(),
      lease_emp: z.string().exactOptional(),
      finance_loan_term: z.string().exactOptional(),
      finance_loan_apr: z.string().exactOptional(),
      finance_emp: z.string().exactOptional(),
      finance_down_payment: z.string().exactOptional(),
      finance_down_payment_per: z.string().exactOptional(),
      car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
      carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
      carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
      year_range: z.string().exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      vins: z.string().exactOptional(),
      taxonomy_vins: z.string().exactOptional(),
      mm: z.string().exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      match: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_aspiration: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      highway_mpg_range: z.string().exactOptional(),
      city_mpg_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      dom_range: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      include_non_vin_listings: z.stringbool().default(false).exactOptional(),
      msa_code: z.string().exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
      plot: z.stringbool().exactOptional(),
      nodedup: z.stringbool().exactOptional(),
      dedup: z.stringbool().exactOptional(),
      owned: z.stringbool().exactOptional(),
      source: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      trim_o: z.string().exactOptional(),
      trim_r: z.string().exactOptional(),
      dom_active_range: z.string().exactOptional(),
      dom_180_range: z.string().exactOptional(),
      exclude_certified: z.stringbool().exactOptional(),
      fuel_type: z.string().exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      photo_links: z.stringbool().exactOptional(),
      photo_links_cached: z.stringbool().exactOptional(),
      stock_no: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      first_seen_at_source_range: z.string().exactOptional(),
      first_seen_at_mc_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      first_seen_at_source_days: z.string().exactOptional(),
      first_seen_at_mc_days: z.string().exactOptional(),
      include_relevant_links: z.stringbool().default(false).exactOptional(),
      inventory_count_range: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      exclude_dealer_ids: z.string().exactOptional(),
      exclude_sources: z.string().exactOptional(),
      in_transit: z.enum(['true', 'false']).exactOptional(),
      seating_capacity: z.string().exactOptional(),
      powertrain_type: z.string().exactOptional(),
      price_change: z.enum(['positive', 'negative']).exactOptional(),
      price_change_range: z.string().exactOptional(),
      active_inventory_date_range: z.string().exactOptional(),
      engine_size_range: z.string().exactOptional(),
      high_value_features: z.string().exactOptional(),
      min_photo_links: z.string().exactOptional(),
      min_photo_links_cached: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      append_api_key: z.stringbool().default(true).exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      include_lease: z.stringbool().exactOptional(),
      include_finance: z.stringbool().exactOptional(),
      lease_term: z.string().exactOptional(),
      lease_down_payment: z.string().exactOptional(),
      lease_emp: z.string().exactOptional(),
      finance_loan_term: z.string().exactOptional(),
      finance_loan_apr: z.string().exactOptional(),
      finance_emp: z.string().exactOptional(),
      finance_down_payment: z.string().exactOptional(),
      finance_down_payment_per: z.string().exactOptional(),
      car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
      carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
      carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      vins: z.string().exactOptional(),
      taxonomy_vins: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      match: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_aspiration: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      highway_mpg_range: z.string().exactOptional(),
      city_mpg_range: z.string().exactOptional(),
      miles_range: z.string().default('1-').exactOptional(),
      price_range: z.string().default('1-').exactOptional(),
      msrp_range: z.string().exactOptional(),
      dom_range: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      include_non_vin_listings: z.stringbool().default(false).exactOptional(),
      msa_code: z.string().exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
      plot: z.stringbool().exactOptional(),
      nodedup: z.stringbool().exactOptional(),
      dedup: z.stringbool().exactOptional(),
      owned: z.stringbool().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      trim_o: z.string().exactOptional(),
      trim_r: z.string().exactOptional(),
      dom_active_range: z.string().exactOptional(),
      dom_180_range: z.string().exactOptional(),
      exclude_certified: z.stringbool().exactOptional(),
      fuel_type: z.string().exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      photo_links: z.stringbool().exactOptional(),
      photo_links_cached: z.stringbool().exactOptional(),
      stock_no: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      first_seen_at_source_range: z.string().exactOptional(),
      first_seen_at_mc_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      first_seen_at_source_days: z.string().exactOptional(),
      first_seen_at_mc_days: z.string().exactOptional(),
      inventory_type: z.enum(['used', 'new']).exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      listing_ids: z
        .array(z.string().meta({ description: 'MC active listing id' }))
        .exactOptional(),
      ranking_criteria: z.object({}).exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      append_api_key: z.stringbool().default(true).exactOptional(),
      listing_ids: z
        .array(z.string().meta({ description: 'MC active listing id' }))
        .exactOptional(),
      ranking_criteria: z.object({}).exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      append_api_key: z.stringbool().default(true).exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      include_lease: z.stringbool().exactOptional(),
      include_finance: z.stringbool().exactOptional(),
      lease_term: z.string().exactOptional(),
      lease_down_payment: z.string().exactOptional(),
      lease_emp: z.string().exactOptional(),
      finance_loan_term: z.string().exactOptional(),
      finance_loan_apr: z.string().exactOptional(),
      finance_emp: z.string().exactOptional(),
      finance_down_payment: z.string().exactOptional(),
      finance_down_payment_per: z.string().exactOptional(),
      car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
      carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
      carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
      year_range: z.string().exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      vins: z.string().exactOptional(),
      taxonomy_vins: z.string().exactOptional(),
      mm: z.string().exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      match: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_aspiration: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      highway_mpg_range: z.string().exactOptional(),
      city_mpg_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      dom_range: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      include_non_vin_listings: z.stringbool().default(false).exactOptional(),
      msa_code: z.string().exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
      plot: z.stringbool().exactOptional(),
      nodedup: z.stringbool().exactOptional(),
      dedup: z.stringbool().exactOptional(),
      owned: z.stringbool().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      source: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      trim_o: z.string().exactOptional(),
      trim_r: z.string().exactOptional(),
      dom_active_range: z.string().exactOptional(),
      dom_180_range: z.string().exactOptional(),
      exclude_certified: z.stringbool().exactOptional(),
      fuel_type: z.string().exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      photo_links: z.stringbool().exactOptional(),
      photo_links_cached: z.stringbool().exactOptional(),
      stock_no: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      first_seen_at_source_range: z.string().exactOptional(),
      first_seen_at_mc_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      first_seen_at_source_days: z.string().exactOptional(),
      first_seen_at_mc_days: z.string().exactOptional(),
      include_relevant_links: z.stringbool().default(false).exactOptional(),
      inventory_count_range: z.string().exactOptional(),
      exclude_dealer_ids: z.string().exactOptional(),
      exclude_sources: z.string().exactOptional(),
      in_transit: z.enum(['true', 'false']).exactOptional(),
      title_type: z.enum(['clean', 'salvage']).exactOptional(),
      seating_capacity: z.string().exactOptional(),
      engine_size_range: z.string().exactOptional(),
      min_photo_links: z.string().exactOptional(),
      min_photo_links_cached: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      field: z.enum([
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
      ]),
      input: z.string(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      source: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      country: z.enum(['US', 'CA', 'us', 'ca']).default('US').exactOptional(),
      car_type: z.enum(['new', 'used']).exactOptional(),
      include_non_vin_listings: z.enum(['true', 'false']).default('false').exactOptional(),
      ignore_case: z.stringbool().default(true).exactOptional(),
      term_counts: z.stringbool().default(false).exactOptional(),
      sort_by: z.enum(['index', 'count']).default('index').exactOptional(),
      seller_type: z.string().exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      inventory_count_range: z.string().exactOptional(),
      exclude_dealer_ids: z.string().exactOptional(),
      exclude_sources: z.string().exactOptional(),
      in_transit: z.enum(['true', 'false']).exactOptional(),
      facet_min_count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      append_api_key: z.stringbool().default(true).exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      include_lease: z.stringbool().exactOptional(),
      include_finance: z.stringbool().exactOptional(),
      lease_term: z.string().exactOptional(),
      lease_down_payment: z.string().exactOptional(),
      lease_emp: z.string().exactOptional(),
      finance_loan_term: z.string().exactOptional(),
      finance_loan_apr: z.string().exactOptional(),
      finance_emp: z.string().exactOptional(),
      finance_down_payment: z.string().exactOptional(),
      finance_down_payment_per: z.string().exactOptional(),
      car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
      carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
      carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
      year_range: z.string().exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      vins: z.string().exactOptional(),
      taxonomy_vins: z.string().exactOptional(),
      mm: z.string().exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      match: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_aspiration: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      highway_mpg_range: z.string().exactOptional(),
      city_mpg_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      dom_range: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      include_non_vin_listings: z.stringbool().default(false).exactOptional(),
      msa_code: z.string().exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
      plot: z.stringbool().exactOptional(),
      nodedup: z.stringbool().exactOptional(),
      dedup: z.stringbool().exactOptional(),
      owned: z.stringbool().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      source: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      trim_o: z.string().exactOptional(),
      trim_r: z.string().exactOptional(),
      dom_active_range: z.string().exactOptional(),
      dom_180_range: z.string().exactOptional(),
      exclude_certified: z.stringbool().exactOptional(),
      fuel_type: z.string().exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      photo_links: z.stringbool().exactOptional(),
      photo_links_cached: z.stringbool().exactOptional(),
      stock_no: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      first_seen_at_source_range: z.string().exactOptional(),
      first_seen_at_mc_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      first_seen_at_source_days: z.string().exactOptional(),
      first_seen_at_mc_days: z.string().exactOptional(),
      include_relevant_links: z.stringbool().default(false).exactOptional(),
      inventory_count_range: z.string().exactOptional(),
      exclude_dealer_ids: z.string().exactOptional(),
      exclude_sources: z.string().exactOptional(),
      exclude_dealer_listings: z.stringbool().exactOptional(),
      in_transit: z.enum(['true', 'false']).exactOptional(),
      seating_capacity: z.string().exactOptional(),
      engine_size_range: z.string().exactOptional(),
      min_photo_links: z.string().exactOptional(),
      min_photo_links_cached: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      offer_type: z.enum(['lease', 'finance', 'cash']).exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      msrp: z.string().exactOptional(),
      apr: z.string().exactOptional(),
      monthly: z.string().exactOptional(),
      monthly_per_thousand: z.string().exactOptional(),
      down_payment: z.string().exactOptional(),
      due_at_signing: z.string().exactOptional(),
      security_deposit: z.string().exactOptional(),
      disposition_fee: z.string().exactOptional(),
      acquisition_fee: z.string().exactOptional(),
      duration: z.string().exactOptional(),
      dealer_contribution: z.string().exactOptional(),
      mileage_charge: z.string().exactOptional(),
      mileage_charge_limit: z.string().exactOptional(),
      cashback_amount: z.string().exactOptional(),
      cashback_target_group: z.string().exactOptional(),
      lease_end_purchase_option: z.string().exactOptional(),
      net_capitalised_cost: z.string().exactOptional(),
      gross_capitalised_cost: z.string().exactOptional(),
      total_monthly_payment: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      city: z.string().exactOptional(),
      state: z.string().exactOptional(),
      country: z.enum(['US', 'CA', 'us', 'ca']).default('US').exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      search_text: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      append_api_key: z.stringbool().default(true).exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(100),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      include_lease: z.stringbool().exactOptional(),
      include_finance: z.stringbool().exactOptional(),
      lease_term: z.string().exactOptional(),
      lease_down_payment: z.string().exactOptional(),
      lease_emp: z.string().exactOptional(),
      finance_loan_term: z.string().exactOptional(),
      finance_loan_apr: z.string().exactOptional(),
      finance_emp: z.string().exactOptional(),
      finance_down_payment: z.string().exactOptional(),
      finance_down_payment_per: z.string().exactOptional(),
      car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
      carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
      carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
      year_range: z.string().exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      source: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      vins: z.string().exactOptional(),
      taxonomy_vins: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      match: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_aspiration: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      highway_mpg_range: z.string().exactOptional(),
      city_mpg_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      dom_range: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      first_seen_at_source_range: z.string().exactOptional(),
      first_seen_at_mc_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      first_seen_at_source_days: z.string().exactOptional(),
      first_seen_at_mc_days: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      include_non_vin_listings: z.stringbool().default(false).exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
      plot: z.stringbool().exactOptional(),
      nodedup: z.stringbool().exactOptional(),
      dedup: z.stringbool().exactOptional(),
      owned: z.stringbool().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      msa_code: z.string().exactOptional(),
      dealer_name: z.string().exactOptional(),
      dealership_group_name: z.string().exactOptional(),
      trim_o: z.string().exactOptional(),
      trim_r: z.string().exactOptional(),
      dom_active_range: z.string().exactOptional(),
      dom_180_range: z.string().exactOptional(),
      exclude_certified: z.stringbool().exactOptional(),
      fuel_type: z.string().exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      photo_links: z.stringbool().exactOptional(),
      photo_links_cached: z.stringbool().exactOptional(),
      stock_no: z.string().exactOptional(),
      sold: z.stringbool().exactOptional(),
      include_relevant_links: z.stringbool().default(false).exactOptional(),
      expired: z.enum(['true', 'false']).exactOptional(),
      exclude_dealer_ids: z.string().exactOptional(),
      exclude_sources: z.string().exactOptional(),
      in_transit: z.enum(['true', 'false']).exactOptional(),
      seating_capacity: z.string().exactOptional(),
      active_inventory_date_range: z.string().exactOptional(),
      engine_size_range: z.string().exactOptional(),
      price_change_range: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      postal_code: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      car_type: z.enum(['new', 'used']).exactOptional(),
      year: z.string().min(4).exactOptional(),
      year_range: z.string().exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      variant: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      msa_code: z.string().exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      country: z
        .enum(['uk', 'england', 'scotland', 'northan ireland', 'wales'])
        .default('uk')
        .exactOptional(),
      plot: z.stringbool().exactOptional(),
      nodedup: z.stringbool().exactOptional(),
      dedup: z.stringbool().exactOptional(),
      county: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      stock_no: z.string().exactOptional(),
      dom_range: z.string().exactOptional(),
      dom_active_range: z.string().exactOptional(),
      dom_180_range: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      first_seen_at_source_range: z.string().exactOptional(),
      first_seen_at_mc_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      first_seen_at_source_days: z.string().exactOptional(),
      first_seen_at_mc_days: z.string().exactOptional(),
      co2_emissions: z.string().exactOptional(),
      insurance_group: z.string().exactOptional(),
      vehicle_registration_mark: z.string().exactOptional(),
      vehicle_registration_date_range: z.string().exactOptional(),
      num_owners: z.string().exactOptional(),
      inventory_count_range: z.string().exactOptional(),
      source: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      exclude_sources: z.string().exactOptional(),
      exclude_dealer_ids: z.string().exactOptional(),
      in_transit: z.enum(['true', 'false']).exactOptional(),
      include_non_vin_listings: z.stringbool().default(false).exactOptional(),
      cylinders: z.string().exactOptional(),
      photo_links: z.stringbool().exactOptional(),
      photo_links_cached: z.stringbool().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      write_off_category: z.string().exactOptional(),
      exclude_write_off_category: z.string().exactOptional(),
      fca_status: z.string().exactOptional(),
      seating_capacity: z.string().exactOptional(),
      vrm: z.string().exactOptional(),
      powertrain_type: z.string().exactOptional(),
      client_filters: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .default(true)
        .exactOptional(),
      boost: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .default(true)
        .exactOptional(),
      car_location_seller_name: z.string().exactOptional(),
      car_location_street: z.string().exactOptional(),
      car_location_city: z.string().exactOptional(),
      car_location_county: z.string().exactOptional(),
      car_location_zip: z.string().exactOptional(),
      car_location_latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      car_location_longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      price_change: z.enum(['positive', 'negative']).exactOptional(),
      price_change_range: z.string().exactOptional(),
      active_inventory_date_range: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_size_range: z.string().exactOptional(),
      uvc_id: z.string().exactOptional(),
      highway_mpg_range: z.string().exactOptional(),
      city_mpg_range: z.string().exactOptional(),
      combined_mpg_range: z.string().exactOptional(),
      owned: z.stringbool().exactOptional(),
      min_photo_links: z.string().exactOptional(),
      min_photo_links_cached: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      append_api_key: z.stringbool().default(true).exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(100),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      include_lease: z.stringbool().exactOptional(),
      include_finance: z.stringbool().exactOptional(),
      lease_term: z.string().exactOptional(),
      lease_down_payment: z.string().exactOptional(),
      lease_emp: z.string().exactOptional(),
      finance_loan_term: z.string().exactOptional(),
      finance_loan_apr: z.string().exactOptional(),
      finance_emp: z.string().exactOptional(),
      finance_down_payment: z.string().exactOptional(),
      finance_down_payment_per: z.string().exactOptional(),
      car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
      carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
      carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
      year_range: z.string().exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      source: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      vins: z.string().exactOptional(),
      taxonomy_vins: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      match: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_aspiration: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      highway_mpg_range: z.string().exactOptional(),
      city_mpg_range: z.string().exactOptional(),
      combined_mpg_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      dom_range: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      first_seen_at_source_range: z.string().exactOptional(),
      first_seen_at_mc_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      first_seen_at_source_days: z.string().exactOptional(),
      first_seen_at_mc_days: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      include_non_vin_listings: z.stringbool().default(false).exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      country: z
        .enum(['uk', 'england', 'scotland', 'northan ireland', 'wales'])
        .default('uk')
        .exactOptional(),
      plot: z.stringbool().exactOptional(),
      nodedup: z.stringbool().exactOptional(),
      dedup: z.stringbool().exactOptional(),
      owned: z.stringbool().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      msa_code: z.string().exactOptional(),
      dealer_name: z.string().exactOptional(),
      dealership_group_name: z.string().exactOptional(),
      trim_o: z.string().exactOptional(),
      trim_r: z.string().exactOptional(),
      dom_active_range: z.string().exactOptional(),
      dom_180_range: z.string().exactOptional(),
      exclude_certified: z.stringbool().exactOptional(),
      fuel_type: z.string().exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      photo_links: z.stringbool().exactOptional(),
      photo_links_cached: z.stringbool().exactOptional(),
      stock_no: z.string().exactOptional(),
      sold: z.stringbool().exactOptional(),
      include_relevant_links: z.stringbool().default(false).exactOptional(),
      expired: z.enum(['true', 'false']).exactOptional(),
      exclude_dealer_ids: z.string().exactOptional(),
      exclude_sources: z.string().exactOptional(),
      in_transit: z.enum(['true', 'false']).exactOptional(),
      seating_capacity: z.string().exactOptional(),
      insurance_group: z.string().exactOptional(),
      vrm: z.string().exactOptional(),
      num_owners: z.string().exactOptional(),
      variant: z.string().exactOptional(),
      postal_code: z.string().exactOptional(),
      write_off_category: z.string().exactOptional(),
      fca_status: z.string().exactOptional(),
      active_inventory_date_range: z.string().exactOptional(),
      engine_size_range: z.string().exactOptional(),
      price_change_range: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      search_text: z.string().exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      inventory_type: z.enum(['used', 'new']).exactOptional(),
      stock_no: z.string().exactOptional(),
      source: z.string().exactOptional(),
      dealer_name: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      category: z.string().exactOptional(),
      sub_category: z.string().exactOptional(),
      hours_used_range: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      msa_code: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      field: z.enum([
        'make',
        'model',
        'trim',
        'body_type',
        'transmission',
        'drivetrain',
        'fuel_type',
        'exterior_color',
        'interior_color',
        'engine',
        'category',
        'sub_category',
        'state',
        'city',
      ]),
      input: z.string(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      inventory_type: z.enum(['used', 'new']).exactOptional(),
      ignore_case: z.stringbool().default(true).exactOptional(),
      term_counts: z.stringbool().default(false).exactOptional(),
      sort_by: z.enum(['index', 'count']).default('index').exactOptional(),
      seller_type: z.string().exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      facet_min_count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      search_text: z.string().exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      taxonomy_vin: z.string().exactOptional(),
      inventory_type: z.enum(['used', 'new']).exactOptional(),
      stock_no: z.string().exactOptional(),
      source: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      color: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      msa_code: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      field: z.enum([
        'make',
        'model',
        'trim',
        'body_type',
        'vehicle_type',
        'transmission',
        'drivetrain',
        'fuel_type',
        'color',
        'engine',
        'state',
        'city',
      ]),
      input: z.string(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      inventory_type: z.enum(['used', 'new']).exactOptional(),
      ignore_case: z.stringbool().default(true).exactOptional(),
      term_counts: z.stringbool().default(false).exactOptional(),
      sort_by: z.enum(['index', 'count']).default('index').exactOptional(),
      seller_type: z.string().exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      facet_min_count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      year_range: z.string().exactOptional(),
      search_text: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      model_o: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      inventory_type: z.enum(['used', 'new']).exactOptional(),
      stock_no: z.string().exactOptional(),
      source: z.string().exactOptional(),
      dealer_name: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      class: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      msa_code: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      slideouts: z.string().exactOptional(),
      length_range: z.string().exactOptional(),
      length: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      seating_capacity: z.string().exactOptional(),
      fresh_water_capacity: z.string().exactOptional(),
      sleeps: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      number_of_awnings: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      gvwr: z.string().exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      field: z.enum([
        'make',
        'model',
        'trim',
        'class',
        'transmission',
        'fuel_type',
        'exterior_color',
        'interior_color',
        'engine',
        'state',
        'city',
      ]),
      input: z.string(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      inventory_type: z.enum(['used', 'new']).exactOptional(),
      ignore_case: z.stringbool().default(true).exactOptional(),
      term_counts: z.stringbool().default(false).exactOptional(),
      sort_by: z.enum(['index', 'count']).default('index').exactOptional(),
      seller_type: z.string().exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      facet_min_count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      year_range: z.string().exactOptional(),
      search_text: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      source: z.string().exactOptional(),
      dealer_name: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      category: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      county: z.string().exactOptional(),
      postal_code: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
      facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
      stats: z.string().exactOptional(),
      last_seen_range: z.string().exactOptional(),
      first_seen_range: z.string().exactOptional(),
      last_seen_days: z.string().exactOptional(),
      first_seen_days: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      seating_capacity: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      mtplm: z.string().exactOptional(),
      sub_category: z.string().exactOptional(),
      availability_status: z.string().exactOptional(),
      berths: z.string().exactOptional(),
      inventory_type: z.enum(['used', 'new']).exactOptional(),
      width_range: z.string().exactOptional(),
      exterior_length_range: z.string().exactOptional(),
      interior_length_range: z.string().exactOptional(),
      drive_type: z.string().exactOptional(),
      steering: z.string().exactOptional(),
      chassis: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
    }),
  )
  .output(UKRVSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

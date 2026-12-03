import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BuildSchema,
  CRMResponseSchema,
  CacheImageResponseSchema,
  CarRankResponseSchema,
  DailyStatsSchema,
  DealerSchema,
  DealersResponseSchema,
  FareValueSchema,
  HeavyEquipmentsListingSchema,
  HeavyEquipmentsSearchResponseSchema,
  HistoricalListingSchema,
  ListingExtraAttributesSchema,
  ListingMediaSchema,
  ListingSchema,
  MdsSchema,
  MotorcycleListingSchema,
  MotorcycleSearchResponseSchema,
  NeoVINSchema,
  PopularCarsSchema,
  PricePredictionSchema,
  RVListingSchema,
  RVSearchResponseSchema,
  SalesSchema,
  SearchAutoCompleteResponseSchema,
  SearchResponseSchema,
  SpecsAutoCompleteResponseSchema,
  UKRVSearchResponseSchema,
  UKSearchResponseSchema,
} from './components'

export const contract = {
  getCarDealerInventoryActive: oc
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
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(SearchResponseSchema),
  getCarRecallVin: oc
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
    .output(SearchResponseSchema),
  getClientConfigureGet: oc
    .route({
      method: 'GET',
      path: '/client/configure/get',
      tags: ['client filters'],
      summary: 'get client filters',
      description: 'get client filters',
      successDescription: 'Successfully get client filters',
    })
    .input(type({ 'api_key?': type('string'), country: type("'US' | 'CA' | 'UK'") })),
  postClientConfigureSet: oc
    .route({
      method: 'POST',
      path: '/client/configure/set',
      tags: ['client filters'],
      summary: 'set client filters',
      description: 'set client filters',
      successDescription: 'Successfully set client filters',
    })
    .input(type({ 'api_key?': type('string'), country: type("'US' | 'CA' | 'UK'") })),
  getCrmCheckCarVin: oc
    .route({
      method: 'GET',
      path: '/crm_check/car/{vin}',
      tags: ['CRM Cleanse API'],
      summary: 'CRM check of a particular vin',
      description: 'Check whether particular vin has had a listing after stipulated date or not',
      successDescription: 'CRM check for given vin',
    })
    .input(
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'api_key?': type('string'),
        sale_date: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .output(CRMResponseSchema),
  getDealerCarUkId: oc
    .route({
      method: 'GET',
      path: '/dealer/car/uk/{id}',
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      successDescription: 'Dealer for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DealerSchema),
  getDealerCarId: oc
    .route({
      method: 'GET',
      path: '/dealer/car/{id}',
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      successDescription: 'Dealer for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DealerSchema),
  getDealerHeavyEquipmentId: oc
    .route({
      method: 'GET',
      path: '/dealer/heavy-equipment/{id}',
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      successDescription: 'Dealer for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DealerSchema),
  getDealerMotorcycleId: oc
    .route({
      method: 'GET',
      path: '/dealer/motorcycle/{id}',
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      successDescription: 'Dealer for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DealerSchema),
  getDealerRvId: oc
    .route({
      method: 'GET',
      path: '/dealer/rv/{id}',
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      successDescription: 'Dealer for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DealerSchema),
  getDealersCar: oc
    .route({
      method: 'GET',
      path: '/dealers/car',
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      successDescription: 'List of dealers for the search',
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
        'country?': type(
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        ),
        'dealer_type?': type("'franchise' | 'independent'"),
        'city?': type('string'),
        'state?': type('string'),
        'listing_count_range?': type('string'),
        'inventory_url?': type('string'),
        'zip?': type('string'),
        'sort_by?': type('string'),
        'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'facets?': type('string'),
        'range_facets?': type('string'),
      }),
    )
    .output(DealersResponseSchema),
  getDealersCarUk: oc
    .route({
      method: 'GET',
      path: '/dealers/car/uk',
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      successDescription: 'List of dealers for the search',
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
        'country?': type(
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        ),
        'dealer_type?': type("'franchise' | 'independent'"),
        'city?': type('string'),
        'county?': type('string'),
        'listing_count_range?': type('string'),
        'inventory_url?': type('string'),
        'postal_code?': type('string'),
        'sort_by?': type('string'),
        'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'facets?': type('string'),
        'range_facets?': type('string'),
      }),
    )
    .output(DealersResponseSchema),
  getDealersHeavyEquipment: oc
    .route({
      method: 'GET',
      path: '/dealers/heavy-equipment',
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      successDescription: 'List of dealers for the search',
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
        'country?': type(
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        ),
        'dealer_type?': type("'franchise' | 'independent'"),
        'city?': type('string'),
        'state?': type('string'),
        'listing_count_range?': type('string'),
        'inventory_url?': type('string'),
        'zip?': type('string'),
        'sort_by?': type('string'),
        'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'facets?': type('string'),
        'range_facets?': type('string'),
      }),
    )
    .output(DealersResponseSchema),
  getDealersMotorcycle: oc
    .route({
      method: 'GET',
      path: '/dealers/motorcycle',
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      successDescription: 'List of dealers for the search',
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
        'country?': type(
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        ),
        'dealer_type?': type("'franchise' | 'independent'"),
        'city?': type('string'),
        'state?': type('string'),
        'listing_count_range?': type('string'),
        'inventory_url?': type('string'),
        'zip?': type('string'),
        'sort_by?': type('string'),
        'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'facets?': type('string'),
        'range_facets?': type('string'),
      }),
    )
    .output(DealersResponseSchema),
  getDealersRv: oc
    .route({
      method: 'GET',
      path: '/dealers/rv',
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      successDescription: 'List of dealers for the search',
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
        'country?': type(
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        ),
        'dealer_type?': type("'franchise' | 'independent'"),
        'city?': type('string'),
        'state?': type('string'),
        'listing_count_range?': type('string'),
        'inventory_url?': type('string'),
        'zip?': type('string'),
        'sort_by?': type('string'),
        'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'facets?': type('string'),
        'range_facets?': type('string'),
      }),
    )
    .output(DealersResponseSchema),
  getDecodeCarEpiVinSpecs: oc
    .route({
      method: 'GET',
      path: '/decode/car/epi/{vin}/specs',
      tags: ['VIN Decoder API'],
      summary: 'EPI VIN Decoder',
      description:
        "Get the basic information on specifications for a car identified by a valid VIN from EPI's decoder",
      successDescription: 'Basic sepcifications details about the car',
    })
    .input(
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'api_key?': type('string'),
      }),
    )
    .output(BuildSchema),
  getDecodeCarNeovinVinSpecs: oc
    .route({
      method: 'GET',
      path: '/decode/car/neovin/{vin}/specs',
      tags: ['VIN Decoder API'],
      summary: 'NeoVIN Decoder',
      description:
        'Get the basic information on specifications for a car identified by a valid VIN from NeoVIN decoder',
      successDescription: 'Basic sepcifications details about the car',
    })
    .input(
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'api_key?': type('string'),
        'include_generic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_decode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(NeoVINSchema),
  getDecodeCarVinSpecs: oc
    .route({
      method: 'GET',
      path: '/decode/car/{vin}/specs',
      tags: ['VIN Decoder API'],
      summary: 'VIN Decoder',
      description:
        'Get the basic information on specifications for a car identified by a valid VIN',
      successDescription: 'Basic sepcifications details about the car',
    })
    .input(
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'),
        ),
        'api_key?': type('string'),
      }),
    )
    .output(BuildSchema),
  getHistoryCarUkVrm: oc
    .route({
      method: 'GET',
      path: '/history/car/uk/{vrm}',
      tags: ['Cars History API'],
      summary: 'Get a cars online listing history',
      description:
        'The history API returns online listing history for a car identified by its VRM. History listings are sorted in the descending order of the listing date / last seen date',
      successDescription: 'Online listing history for the given vrm',
    })
    .input(
      type({
        vrm: type('string'),
        'api_key?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include_duplicates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
      }),
    )
    .output(type(HistoricalListingSchema).array()),
  getHistoryCarVin: oc
    .route({
      method: 'GET',
      path: '/history/car/{vin}',
      tags: ['Cars History API'],
      summary: 'Get a cars online listing history',
      description:
        'The history API returns online listing history for a car identified by its VIN. History listings are sorted in the descending order of the listing date / last seen date',
      successDescription: 'Online listing history for the given vin',
    })
    .input(
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'api_key?': type('string'),
        'fields?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include_duplicates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
      }),
    )
    .output(type(HistoricalListingSchema).array()),
  getImageCacheCarListingIDImageID: oc
    .route({
      method: 'GET',
      path: '/image/cache/car/{listingID}/{imageID}',
      tags: ['Car Cached Image'],
      summary: 'Fetch cached image',
      description: 'Fetch the cached car image',
      successDescription: 'Cached image of the car',
    })
    .input(type({ listingID: type('string'), imageID: type('string'), 'api_key?': type('string') }))
    .output(CacheImageResponseSchema),
  getListingCarAuctionId: oc
    .route({
      method: 'GET',
      path: '/listing/car/auction/{id}',
      tags: ['Car Search'],
      summary: 'Listing by id',
      description: 'Get a particular auction listing by its id',
      successDescription: 'Listing for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(ListingSchema),
  getListingCarAuctionIdExtra: oc
    .route({
      method: 'GET',
      path: '/listing/car/auction/{id}/extra',
      tags: ['Car Search'],
      summary: 'Long text Listings attributes for Listing with the given id',
      description: 'Get listing options, features, seller comments',
      successDescription: 'ListingAttributes for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingExtraAttributesSchema),
  getListingCarAuctionIdMedia: oc
    .route({
      method: 'GET',
      path: '/listing/car/auction/{id}/media',
      tags: ['Car Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      successDescription: 'ListingMedia for the given listing id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ListingMediaSchema),
  getListingCarFsboId: oc
    .route({
      method: 'GET',
      path: '/listing/car/fsbo/{id}',
      tags: ['Car Search'],
      summary: 'Listing by id',
      description: 'Get a particular private party listing by its id',
      successDescription: 'Listing for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(ListingSchema),
  getListingCarFsboIdExtra: oc
    .route({
      method: 'GET',
      path: '/listing/car/fsbo/{id}/extra',
      tags: ['Car Search'],
      summary: 'Long text Listings attributes for Listing with the given id',
      description: 'Get listing options, features, seller comments',
      successDescription: 'ListingAttributes for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingExtraAttributesSchema),
  getListingCarFsboIdMedia: oc
    .route({
      method: 'GET',
      path: '/listing/car/fsbo/{id}/media',
      tags: ['Car Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      successDescription: 'ListingMedia for the given listing id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ListingMediaSchema),
  getListingCarUkId: oc
    .route({
      method: 'GET',
      path: '/listing/car/uk/{id}',
      tags: ['Car Search'],
      summary: 'Listing by id',
      description: 'Get a particular dealer listing by its id',
      successDescription: 'Listing for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ListingSchema),
  getListingCarUkIdExtra: oc
    .route({
      method: 'GET',
      path: '/listing/car/uk/{id}/extra',
      tags: ['Car Search'],
      summary: 'Long text Listings attributes for Listing with the given id',
      description: 'Get listing options, features, seller comments',
      successDescription: 'ListingAttributes for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingExtraAttributesSchema),
  getListingCarUkIdMedia: oc
    .route({
      method: 'GET',
      path: '/listing/car/uk/{id}/media',
      tags: ['Car Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      successDescription: 'ListingMedia for the given listing id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ListingMediaSchema),
  getListingCarId: oc
    .route({
      method: 'GET',
      path: '/listing/car/{id}',
      tags: ['Car Search'],
      summary: 'Listing by id',
      description: 'Get a particular dealer listing by its id',
      successDescription: 'Listing for the given id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(ListingSchema),
  getListingCarIdExtra: oc
    .route({
      method: 'GET',
      path: '/listing/car/{id}/extra',
      tags: ['Car Search'],
      summary: 'Long text Listings attributes for Listing with the given id',
      description: 'Get listing options, features, seller comments',
      successDescription: 'ListingAttributes for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingExtraAttributesSchema),
  getListingCarIdMedia: oc
    .route({
      method: 'GET',
      path: '/listing/car/{id}/media',
      tags: ['Car Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      successDescription: 'ListingMedia for the given listing id',
    })
    .input(
      type({
        id: type('string'),
        'api_key?': type('string'),
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ListingMediaSchema),
  getListingHeavyEquipmentId: oc
    .route({
      method: 'GET',
      path: '/listing/heavy-equipment/{id}',
      tags: ['Heavy Equipment Search'],
      summary: 'Heavy equipment listing by id',
      description: 'Get a particular Heavy equipment listing by its id',
      successDescription: 'Heavy equipment listing for the given id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(HeavyEquipmentsListingSchema),
  getListingHeavyEquipmentIdExtra: oc
    .route({
      method: 'GET',
      path: '/listing/heavy-equipment/{id}/extra',
      tags: ['Heavy Equipment Search'],
      summary: 'Long text Heavy equipment Listings attributes for Listing with the given id',
      description: 'Get Heavy equipment listing options, features, seller comments',
      successDescription: 'Heavy equipment ListingAttributes for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingExtraAttributesSchema),
  getListingHeavyEquipmentIdMedia: oc
    .route({
      method: 'GET',
      path: '/listing/heavy-equipment/{id}/media',
      tags: ['Heavy Equipment Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      successDescription: 'Listing Media for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingMediaSchema),
  getListingMotorcycleId: oc
    .route({
      method: 'GET',
      path: '/listing/motorcycle/{id}',
      tags: ['Motorcycle Search'],
      summary: 'Motorcycle listing by id',
      description: 'Get a particular Motorcycle listing by its id',
      successDescription: 'Motorcycle listing for the given id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(MotorcycleListingSchema),
  getListingMotorcycleIdExtra: oc
    .route({
      method: 'GET',
      path: '/listing/motorcycle/{id}/extra',
      tags: ['Motorcycle Search'],
      summary: 'Long text Motorcycle Listings attributes for Listing with the given id',
      description: 'Get Motorcycle listing options, features, seller comments',
      successDescription: 'Motorcycle ListingAttributes for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingExtraAttributesSchema),
  getListingMotorcycleIdMedia: oc
    .route({
      method: 'GET',
      path: '/listing/motorcycle/{id}/media',
      tags: ['Motorcycle Search'],
      summary: 'Motorcycle listing media by id',
      description: 'Get Motorcycle listing media (photo, photos) by id',
      successDescription: 'Motorcycle listing media for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingMediaSchema),
  getListingRvUkId: oc
    .route({
      method: 'GET',
      path: '/listing/rv/uk/{id}',
      tags: ['RV Search'],
      summary: 'RV listing by id',
      description: 'Get a particular RV listing by its id',
      successDescription: 'RV listing for the given id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(RVListingSchema),
  getListingRvUkIdExtra: oc
    .route({
      method: 'GET',
      path: '/listing/rv/uk/{id}/extra',
      tags: ['RV Search'],
      summary: 'Long text RV Listings attributes for Listing with the given id',
      description: 'Get RV listing options, features, seller comments',
      successDescription: 'RV ListingAttributes for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingExtraAttributesSchema),
  getListingRvUkIdMedia: oc
    .route({
      method: 'GET',
      path: '/listing/rv/uk/{id}/media',
      tags: ['RV Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      successDescription: 'Listing Media for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingMediaSchema),
  getListingRvId: oc
    .route({
      method: 'GET',
      path: '/listing/rv/{id}',
      tags: ['RV Search'],
      summary: 'RV listing by id',
      description: 'Get a particular RV listing by its id',
      successDescription: 'RV listing for the given id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(RVListingSchema),
  getListingRvIdExtra: oc
    .route({
      method: 'GET',
      path: '/listing/rv/{id}/extra',
      tags: ['RV Search'],
      summary: 'Long text RV Listings attributes for Listing with the given id',
      description: 'Get RV listing options, features, seller comments',
      successDescription: 'RV ListingAttributes for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingExtraAttributesSchema),
  getListingRvIdMedia: oc
    .route({
      method: 'GET',
      path: '/listing/rv/{id}/media',
      tags: ['RV Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      successDescription: 'Listing Media for the given listing id',
    })
    .input(type({ id: type('string'), 'api_key?': type('string') }))
    .output(ListingMediaSchema),
  getMdsCar: oc
    .route({
      method: 'GET',
      path: '/mds/car',
      tags: ['Cars Market API'],
      summary: 'Market Days Supply',
      description:
        'Get the basic information on specifications for a car identified by a valid VIN',
      successDescription: 'Provides Market Days supply for year make model or trim combination',
    })
    .input(
      type({
        'api_key?': type('string'),
        'vin?': type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'zip?': type('string'),
        'msa_code?': type('string'),
        'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'country?': type("'US' | 'CA' | 'us' | 'ca'"),
        'state?': type('string'),
        'city?': type('string'),
        'ymmt?': type('string'),
        'car_type?': type("'new' | 'used' | 'certified'"),
        'lease_term?': type('string'),
        'lease_down_payment?': type('string'),
        'lease_emp?': type('string'),
        'finance_loan_term?': type('string'),
        'finance_loan_apr?': type('string'),
        'finance_emp?': type('string'),
        'finance_down_payment?': type('string'),
        'finance_down_payment_per?': type('string'),
        'carfax_1_owner?': type("'true' | 'false'"),
        'carfax_clean_title?': type("'true' | 'false'"),
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': type('string'),
        'model?': type('string'),
        'trim?': type('string'),
        'dealer_id?': type('string'),
        'source?': type('string'),
        'body_type?': type('string'),
        'body_subtype?': type('string'),
        'vehicle_type?': type('string'),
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
        'dealership_group_name?': type('string'),
        'dom_active_range?': type('string'),
        'dom_180_range?': type('string'),
        'fuel_type?': type('string'),
        'dealer_type?': type("'franchise' | 'independent'"),
        'engine_size_range?': type('string'),
      }),
    )
    .output(MdsSchema),
  getPopularCars: oc
    .route({
      method: 'GET',
      path: '/popular/cars',
      tags: ['Cars Market API'],
      summary: 'Get make model wise top 50 popular cars on national, state, city level',
      description: 'Get make model wise top 50 popular cars on national, state, city level',
      successDescription: 'List of most popular top 50 cars',
    })
    .input(
      type({
        'api_key?': type('string'),
        'state?': type('string'),
        'city_state?': type('string'),
        car_type: type("'new' | 'used'"),
        'country?': type("'us' | 'ca' | 'US' | 'CA'"),
      }),
    )
    .output(PopularCarsSchema),
  getPredictCarPrice: oc
    .route({
      method: 'GET',
      path: '/predict/car/price',
      tags: ['Cars Market API'],
      summary: "Predict car price based on it's specifications",
      description: "Predict car price based on it's specifications",
      successDescription: "Predicted price of the car along with it's specifications",
    })
    .input(
      type({
        'api_key?': type('string'),
        'vin?': type('string'),
        car_type: type("'used' | 'new'"),
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'make?': type('string'),
        'model?': type('string'),
        'trim?': type('string'),
        'is_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'carfax_1_owner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'carfax_clean_title?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'base_exterior_color?': type('string'),
        'base_interior_color?': type('string'),
        'transmission?': type("'Manual' | 'Automatic'"),
        'drivetrain?': type("'4WD' | 'AWD' | 'FWD' | 'RWD'"),
        'engine_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'engine_block?': type("'I' | 'V' | 'H'"),
        'cylinders?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'doors?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'highway_mpg?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'city_mpg?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
        'miles?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'zip?': type('string'),
        'country?': type("'us' | 'ca'"),
      }),
    )
    .output(PricePredictionSchema),
  getPredictCarUkFmv: oc
    .route({
      method: 'GET',
      path: '/predict/car/uk/fmv',
      tags: ['Cars Market API'],
      summary: 'Predict fare value of car for UK based on YMMT & miles',
      description: 'Predict fare value of car for UK based on YMMT & miles',
      successDescription: 'Predict fare value of car for UK based on YMMT & miles',
    })
    .input(
      type({
        'api_key?': type('string'),
        'vrm?': type('string'),
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'make?': type('string'),
        'model?': type('string'),
        'variant?': type('string'),
        'miles?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'postal_code?': type('string'),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FareValueSchema),
  getPredictCarUkPrice: oc
    .route({
      method: 'GET',
      path: '/predict/car/uk/price',
      tags: ['Cars Market API'],
      summary: "Predict car price for UK based on it's specifications",
      description: "Predict car price for UK based on it's specifications",
      successDescription: "Predicted price of the car along with it's specifications",
    })
    .input(
      type({
        'api_key?': type('string'),
        'vrm?': type('string'),
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'make?': type('string'),
        'model?': type('string'),
        'trim?': type('string'),
        'base_exterior_color?': type('string'),
        'transmission?': type("'Manual' | 'Automatic'"),
        'drivetrain?': type('string'),
        'engine_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cylinders?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'doors?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fuel_type?': type('string'),
        'highway_mpg?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'city_mpg?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'combined_mpg?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
        'miles?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'zip?': type('string'),
      }),
    )
    .output(PricePredictionSchema),
  getSalesCar: oc
    .route({
      method: 'GET',
      path: '/sales/car',
      tags: ['Cars Market API'],
      summary: 'Get sales count by make, model, year, trim or taxonomy vin',
      description:
        'Get a sales count for city, state or national level by make, model, year, trim or taxonomy vin',
      successDescription: 'Sales count for given parameters',
    })
    .input(
      type({
        'api_key?': type('string'),
        'car_type?': type("'new' | 'used'"),
        'make?': type('string'),
        'mm?': type('string'),
        'ymm?': type('string'),
        'ymmt?': type('string'),
        'taxonomy_vin?': type('string'),
        'state?': type('string'),
        'city_state?': type('string'),
        'vin?': type('string'),
        'country?': type("'us' | 'ca' | 'US' | 'CA'"),
      }),
    )
    .output(SalesSchema),
  getSearchCarActive: oc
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
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(SearchResponseSchema),
  postSearchCarActiveRank: oc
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
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(CarRankResponseSchema),
  postSearchCarActiveRankListings: oc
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
    .output(CarRankResponseSchema),
  getSearchCarAuctionActive: oc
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
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(SearchResponseSchema),
  getSearchCarAutoComplete: oc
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
    .output(SearchAutoCompleteResponseSchema),
  getSearchCarFsboActive: oc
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
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(SearchResponseSchema),
  getSearchCarIncentiveOem: oc
    .route({
      method: 'GET',
      path: '/search/car/incentive/oem',
      tags: ['OEM Incentive Search'],
      summary: 'Gets oem incentive listings for the given search criteria',
      description:
        'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active oem incentive from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      successDescription:
        'List of all oem incentive listings matching the search & filter criteria',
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
    .output(SearchResponseSchema),
  getSearchCarRecents: oc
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
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(SearchResponseSchema),
  getSearchCarUkActive: oc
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
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(UKSearchResponseSchema),
  getSearchCarUkRecents: oc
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
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(UKSearchResponseSchema),
  getSearchHeavyEquipmentActive: oc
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
    .output(HeavyEquipmentsSearchResponseSchema),
  getSearchHeavyEquipmentAutoComplete: oc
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
    .output(SearchAutoCompleteResponseSchema),
  getSearchMotorcycleActive: oc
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
    .output(MotorcycleSearchResponseSchema),
  getSearchMotorcycleAutoComplete: oc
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
    .output(SearchAutoCompleteResponseSchema),
  getSearchRvActive: oc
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
    .output(RVSearchResponseSchema),
  getSearchRvAutoComplete: oc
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
    .output(SearchAutoCompleteResponseSchema),
  getSearchRvUkActive: oc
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
    .output(UKRVSearchResponseSchema),
  getSpecsCarAutoComplete: oc
    .route({
      method: 'GET',
      path: '/specs/car/auto-complete',
      tags: ['VIN Decoder API'],
      summary: 'API for auto-completion of inputs based on taxonomy',
      description:
        'Auto-complete the inputs of your end users, not from active set but from taxonomy (decoder database)',
      successDescription: 'Unique terms available in given field for auto completion',
    })
    .input(
      type({
        'api_key?': type('string'),
        field: type(
          "'make' | 'model' | 'trim' | 'body_type' | 'body_subtype' | 'vehicle_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'engine' | 'engine_size' | 'engine_block'",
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
        'engine?': type('string'),
        'engine_size?': type('string'),
        'engine_block?': type('string'),
        'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'facet_min_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(SpecsAutoCompleteResponseSchema),
  getSpecsCarTerms: oc
    .route({
      method: 'GET',
      path: '/specs/car/terms',
      tags: ['VIN Decoder API'],
      summary: 'API for getting terms from taxonomy',
      description: 'Facets on taxonomy',
      successDescription: 'List of unique terms for specified fields',
    })
    .input(
      type({
        'api_key?': type('string'),
        field: type('string'),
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
        'engine?': type('string'),
        'engine_size?': type('string'),
        'engine_block?': type('string'),
      }),
    )
    .output(SpecsAutoCompleteResponseSchema),
  getStatsCar: oc
    .route({
      method: 'GET',
      path: '/stats/car',
      tags: ['Cars Market API'],
      summary: 'Price, Miles and Days on Market stats',
      description: 'National, state and city level stats for price, miles and dom',
      successDescription: 'Data with Market averages and stats',
    })
    .input(
      type({
        'api_key?': type('string'),
        'country?': type("'us' | 'ca'"),
        'car_type?': type("'new' | 'used'"),
        'ymm?': type('string'),
        'ymmt?': type('string'),
        'taxonomy_vin?': type('string'),
        'vin?': type('string'),
        'state?': type('string'),
        'city_state?': type('string'),
      }),
    )
    .output(DailyStatsSchema),
}

import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        include_lease: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_finance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lease_term: v.optional(v.string()),
        lease_down_payment: v.optional(v.string()),
        lease_emp: v.optional(v.string()),
        finance_loan_term: v.optional(v.string()),
        finance_loan_apr: v.optional(v.string()),
        finance_emp: v.optional(v.string()),
        finance_down_payment: v.optional(v.string()),
        finance_down_payment_per: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
        carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
        carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
        year_range: v.optional(v.string()),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        vin: v.optional(v.string()),
        source: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        vins: v.optional(v.string()),
        taxonomy_vins: v.optional(v.string()),
        mm: v.optional(v.string()),
        ymm: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        match: v.optional(v.string()),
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
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include_non_vin_listings: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        msa_code: v.optional(v.string()),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US')),
        plot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nodedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        dealer_name: v.optional(v.string()),
        dealership_group_name: v.optional(v.string()),
        trim_o: v.optional(v.string()),
        trim_r: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        exclude_certified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fuel_type: v.optional(v.string()),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        photo_links: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        photo_links_cached: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stock_no: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        first_seen_at_source_range: v.optional(v.string()),
        first_seen_at_mc_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        first_seen_at_source_days: v.optional(v.string()),
        first_seen_at_mc_days: v.optional(v.string()),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        inventory_count_range: v.optional(v.string()),
        in_transit: v.optional(v.picklist(['true', 'false'])),
        seating_capacity: v.optional(v.string()),
        engine_size_range: v.optional(v.string()),
        powertrain_type: v.optional(v.string()),
        min_photo_links: v.optional(v.string()),
        min_photo_links_cached: v.optional(v.string()),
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
      v.object({
        vin: v.pipe(v.string(), v.minCodePoints(10)),
        api_key: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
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
    .input(v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) })),
  postClientConfigureSet: oc
    .route({
      method: 'POST',
      path: '/client/configure/set',
      tags: ['client filters'],
      summary: 'set client filters',
      description: 'set client filters',
      successDescription: 'Successfully set client filters',
    })
    .input(v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) })),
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
      v.object({
        vin: v.pipe(v.string(), v.minCodePoints(10)),
        api_key: v.optional(v.string()),
        sale_date: v.pipe(v.string(), v.minCodePoints(8)),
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        api_key: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        county: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        postal_code: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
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
      v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)), api_key: v.optional(v.string()) }),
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
      v.object({
        vin: v.pipe(v.string(), v.minCodePoints(10)),
        api_key: v.optional(v.string()),
        include_generic: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        force_decode: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({ vin: v.pipe(v.string(), v.minCodePoints(17)), api_key: v.optional(v.string()) }),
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
      v.object({
        vrm: v.string(),
        api_key: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        include_duplicates: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
      }),
    )
    .output(v.array(HistoricalListingSchema)),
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
      v.object({
        vin: v.pipe(v.string(), v.minCodePoints(10)),
        api_key: v.optional(v.string()),
        fields: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        include_duplicates: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
      }),
    )
    .output(v.array(HistoricalListingSchema)),
  getImageCacheCarListingIDImageID: oc
    .route({
      method: 'GET',
      path: '/image/cache/car/{listingID}/{imageID}',
      tags: ['Car Cached Image'],
      summary: 'Fetch cached image',
      description: 'Fetch the cached car image',
      successDescription: 'Cached image of the car',
    })
    .input(
      v.object({ listingID: v.string(), imageID: v.string(), api_key: v.optional(v.string()) }),
    )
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
      v.object({
        id: v.string(),
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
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
      v.object({
        api_key: v.optional(v.string()),
        state: v.optional(v.string()),
        city_state: v.optional(v.string()),
        car_type: v.picklist(['new', 'used']),
        country: v.optional(v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us')),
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
      v.object({
        api_key: v.optional(v.string()),
        vin: v.optional(v.string()),
        car_type: v.picklist(['used', 'new']),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        is_certified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        carfax_1_owner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        carfax_clean_title: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        base_exterior_color: v.optional(v.string()),
        base_interior_color: v.optional(v.string()),
        transmission: v.optional(v.picklist(['Manual', 'Automatic'])),
        drivetrain: v.optional(v.picklist(['4WD', 'AWD', 'FWD', 'RWD'])),
        engine_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        engine_block: v.optional(v.picklist(['I', 'V', 'H'])),
        cylinders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        doors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        highway_mpg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        city_mpg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
        miles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        zip: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['us', 'ca']), 'us')),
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
      v.object({
        api_key: v.optional(v.string()),
        vrm: v.optional(v.string()),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        variant: v.optional(v.string()),
        miles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        postal_code: v.optional(v.string()),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        api_key: v.optional(v.string()),
        vrm: v.optional(v.string()),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        base_exterior_color: v.optional(v.string()),
        transmission: v.optional(v.picklist(['Manual', 'Automatic'])),
        drivetrain: v.optional(v.string()),
        engine_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        cylinders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        doors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fuel_type: v.optional(v.string()),
        highway_mpg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        city_mpg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        combined_mpg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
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
        miles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        zip: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        car_type: v.optional(v.optional(v.picklist(['new', 'used']), 'used')),
        make: v.optional(v.string()),
        mm: v.optional(v.string()),
        ymm: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        taxonomy_vin: v.optional(v.string()),
        state: v.optional(v.string()),
        city_state: v.optional(v.string()),
        vin: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us')),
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
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        include_lease: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_finance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lease_term: v.optional(v.string()),
        lease_down_payment: v.optional(v.string()),
        lease_emp: v.optional(v.string()),
        finance_loan_term: v.optional(v.string()),
        finance_loan_apr: v.optional(v.string()),
        finance_emp: v.optional(v.string()),
        finance_down_payment: v.optional(v.string()),
        finance_down_payment_per: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
        carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
        carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
        year_range: v.optional(v.string()),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        vin: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        vins: v.optional(v.string()),
        taxonomy_vins: v.optional(v.string()),
        mm: v.optional(v.string()),
        ymm: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        match: v.optional(v.string()),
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
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include_non_vin_listings: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        msa_code: v.optional(v.string()),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US')),
        plot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nodedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        trim_o: v.optional(v.string()),
        trim_r: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        exclude_certified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fuel_type: v.optional(v.string()),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        photo_links: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        photo_links_cached: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stock_no: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        first_seen_at_source_range: v.optional(v.string()),
        first_seen_at_mc_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        first_seen_at_source_days: v.optional(v.string()),
        first_seen_at_mc_days: v.optional(v.string()),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        inventory_count_range: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        exclude_dealer_ids: v.optional(v.string()),
        exclude_sources: v.optional(v.string()),
        in_transit: v.optional(v.picklist(['true', 'false'])),
        seating_capacity: v.optional(v.string()),
        powertrain_type: v.optional(v.string()),
        price_change: v.optional(v.picklist(['positive', 'negative'])),
        price_change_range: v.optional(v.string()),
        active_inventory_date_range: v.optional(v.string()),
        engine_size_range: v.optional(v.string()),
        high_value_features: v.optional(v.string()),
        min_photo_links: v.optional(v.string()),
        min_photo_links_cached: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        include_lease: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_finance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lease_term: v.optional(v.string()),
        lease_down_payment: v.optional(v.string()),
        lease_emp: v.optional(v.string()),
        finance_loan_term: v.optional(v.string()),
        finance_loan_apr: v.optional(v.string()),
        finance_emp: v.optional(v.string()),
        finance_down_payment: v.optional(v.string()),
        finance_down_payment_per: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
        carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
        carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        vin: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        vins: v.optional(v.string()),
        taxonomy_vins: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        match: v.optional(v.string()),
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
        miles_range: v.optional(v.optional(v.string(), '1-')),
        price_range: v.optional(v.optional(v.string(), '1-')),
        msrp_range: v.optional(v.string()),
        dom_range: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include_non_vin_listings: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        msa_code: v.optional(v.string()),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US')),
        plot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nodedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        trim_o: v.optional(v.string()),
        trim_r: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        exclude_certified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fuel_type: v.optional(v.string()),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        photo_links: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        photo_links_cached: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stock_no: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        first_seen_at_source_range: v.optional(v.string()),
        first_seen_at_mc_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        first_seen_at_source_days: v.optional(v.string()),
        first_seen_at_mc_days: v.optional(v.string()),
        inventory_type: v.optional(v.picklist(['used', 'new'])),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        listing_ids: v.optional(v.array(v.pipe(v.string(), v.description('MC active listing id')))),
        ranking_criteria: v.optional(v.object({})),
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
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        listing_ids: v.optional(v.array(v.pipe(v.string(), v.description('MC active listing id')))),
        ranking_criteria: v.optional(v.object({})),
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
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        include_lease: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_finance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lease_term: v.optional(v.string()),
        lease_down_payment: v.optional(v.string()),
        lease_emp: v.optional(v.string()),
        finance_loan_term: v.optional(v.string()),
        finance_loan_apr: v.optional(v.string()),
        finance_emp: v.optional(v.string()),
        finance_down_payment: v.optional(v.string()),
        finance_down_payment_per: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
        carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
        carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
        year_range: v.optional(v.string()),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        vin: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        vins: v.optional(v.string()),
        taxonomy_vins: v.optional(v.string()),
        mm: v.optional(v.string()),
        ymm: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        match: v.optional(v.string()),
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
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include_non_vin_listings: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        msa_code: v.optional(v.string()),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US')),
        plot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nodedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        source: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        trim_o: v.optional(v.string()),
        trim_r: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        exclude_certified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fuel_type: v.optional(v.string()),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        photo_links: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        photo_links_cached: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stock_no: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        first_seen_at_source_range: v.optional(v.string()),
        first_seen_at_mc_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        first_seen_at_source_days: v.optional(v.string()),
        first_seen_at_mc_days: v.optional(v.string()),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        inventory_count_range: v.optional(v.string()),
        exclude_dealer_ids: v.optional(v.string()),
        exclude_sources: v.optional(v.string()),
        in_transit: v.optional(v.picklist(['true', 'false'])),
        title_type: v.optional(v.picklist(['clean', 'salvage'])),
        seating_capacity: v.optional(v.string()),
        engine_size_range: v.optional(v.string()),
        min_photo_links: v.optional(v.string()),
        min_photo_links_cached: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        field: v.picklist([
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
        input: v.string(),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        exterior_color: v.optional(v.string()),
        interior_color: v.optional(v.string()),
        engine: v.optional(v.string()),
        engine_size: v.optional(v.string()),
        engine_block: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        source: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US')),
        car_type: v.optional(v.picklist(['new', 'used'])),
        include_non_vin_listings: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
        ignore_case: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        term_counts: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort_by: v.optional(v.optional(v.picklist(['index', 'count']), 'index')),
        seller_type: v.optional(v.string()),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        inventory_count_range: v.optional(v.string()),
        exclude_dealer_ids: v.optional(v.string()),
        exclude_sources: v.optional(v.string()),
        in_transit: v.optional(v.picklist(['true', 'false'])),
        facet_min_count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        include_lease: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_finance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lease_term: v.optional(v.string()),
        lease_down_payment: v.optional(v.string()),
        lease_emp: v.optional(v.string()),
        finance_loan_term: v.optional(v.string()),
        finance_loan_apr: v.optional(v.string()),
        finance_emp: v.optional(v.string()),
        finance_down_payment: v.optional(v.string()),
        finance_down_payment_per: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
        carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
        carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
        year_range: v.optional(v.string()),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        vin: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        vins: v.optional(v.string()),
        taxonomy_vins: v.optional(v.string()),
        mm: v.optional(v.string()),
        ymm: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        match: v.optional(v.string()),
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
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include_non_vin_listings: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        msa_code: v.optional(v.string()),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US')),
        plot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nodedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        source: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        trim_o: v.optional(v.string()),
        trim_r: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        exclude_certified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fuel_type: v.optional(v.string()),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        photo_links: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        photo_links_cached: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stock_no: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        first_seen_at_source_range: v.optional(v.string()),
        first_seen_at_mc_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        first_seen_at_source_days: v.optional(v.string()),
        first_seen_at_mc_days: v.optional(v.string()),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        inventory_count_range: v.optional(v.string()),
        exclude_dealer_ids: v.optional(v.string()),
        exclude_sources: v.optional(v.string()),
        exclude_dealer_listings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        in_transit: v.optional(v.picklist(['true', 'false'])),
        seating_capacity: v.optional(v.string()),
        engine_size_range: v.optional(v.string()),
        min_photo_links: v.optional(v.string()),
        min_photo_links_cached: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        offer_type: v.optional(v.picklist(['lease', 'finance', 'cash'])),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        msrp: v.optional(v.string()),
        apr: v.optional(v.string()),
        monthly: v.optional(v.string()),
        monthly_per_thousand: v.optional(v.string()),
        down_payment: v.optional(v.string()),
        due_at_signing: v.optional(v.string()),
        security_deposit: v.optional(v.string()),
        disposition_fee: v.optional(v.string()),
        acquisition_fee: v.optional(v.string()),
        duration: v.optional(v.string()),
        dealer_contribution: v.optional(v.string()),
        mileage_charge: v.optional(v.string()),
        mileage_charge_limit: v.optional(v.string()),
        cashback_amount: v.optional(v.string()),
        cashback_target_group: v.optional(v.string()),
        lease_end_purchase_option: v.optional(v.string()),
        net_capitalised_cost: v.optional(v.string()),
        gross_capitalised_cost: v.optional(v.string()),
        total_monthly_payment: v.optional(v.string()),
        zip: v.optional(v.string()),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US')),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        search_text: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        zip: v.optional(v.string()),
        include_lease: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_finance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lease_term: v.optional(v.string()),
        lease_down_payment: v.optional(v.string()),
        lease_emp: v.optional(v.string()),
        finance_loan_term: v.optional(v.string()),
        finance_loan_apr: v.optional(v.string()),
        finance_emp: v.optional(v.string()),
        finance_down_payment: v.optional(v.string()),
        finance_down_payment_per: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
        carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
        carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
        year_range: v.optional(v.string()),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        vin: v.optional(v.string()),
        source: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        vins: v.optional(v.string()),
        taxonomy_vins: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        match: v.optional(v.string()),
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
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        first_seen_at_source_range: v.optional(v.string()),
        first_seen_at_mc_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        first_seen_at_source_days: v.optional(v.string()),
        first_seen_at_mc_days: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include_non_vin_listings: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US')),
        plot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nodedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        msa_code: v.optional(v.string()),
        dealer_name: v.optional(v.string()),
        dealership_group_name: v.optional(v.string()),
        trim_o: v.optional(v.string()),
        trim_r: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        exclude_certified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fuel_type: v.optional(v.string()),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        photo_links: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        photo_links_cached: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stock_no: v.optional(v.string()),
        sold: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expired: v.optional(v.picklist(['true', 'false'])),
        exclude_dealer_ids: v.optional(v.string()),
        exclude_sources: v.optional(v.string()),
        in_transit: v.optional(v.picklist(['true', 'false'])),
        seating_capacity: v.optional(v.string()),
        active_inventory_date_range: v.optional(v.string()),
        engine_size_range: v.optional(v.string()),
        price_change_range: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        postal_code: v.optional(v.string()),
        zip: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used'])),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        year_range: v.optional(v.string()),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        variant: v.optional(v.string()),
        trim: v.optional(v.string()),
        vin: v.optional(v.string()),
        body_type: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        transmission: v.optional(v.string()),
        doors: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        exterior_color: v.optional(v.string()),
        interior_color: v.optional(v.string()),
        engine: v.optional(v.string()),
        miles_range: v.optional(v.string()),
        price_range: v.optional(v.string()),
        msrp_range: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        msa_code: v.optional(v.string()),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        country: v.optional(
          v.optional(v.picklist(['uk', 'england', 'scotland', 'northan ireland', 'wales']), 'uk'),
        ),
        plot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nodedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        county: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        stock_no: v.optional(v.string()),
        dom_range: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        first_seen_at_source_range: v.optional(v.string()),
        first_seen_at_mc_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        first_seen_at_source_days: v.optional(v.string()),
        first_seen_at_mc_days: v.optional(v.string()),
        co2_emissions: v.optional(v.string()),
        insurance_group: v.optional(v.string()),
        vehicle_registration_mark: v.optional(v.string()),
        vehicle_registration_date_range: v.optional(v.string()),
        num_owners: v.optional(v.string()),
        inventory_count_range: v.optional(v.string()),
        source: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        exclude_sources: v.optional(v.string()),
        exclude_dealer_ids: v.optional(v.string()),
        in_transit: v.optional(v.picklist(['true', 'false'])),
        include_non_vin_listings: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cylinders: v.optional(v.string()),
        photo_links: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        photo_links_cached: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        base_exterior_color: v.optional(v.string()),
        base_interior_color: v.optional(v.string()),
        write_off_category: v.optional(v.string()),
        exclude_write_off_category: v.optional(v.string()),
        fca_status: v.optional(v.string()),
        seating_capacity: v.optional(v.string()),
        vrm: v.optional(v.string()),
        powertrain_type: v.optional(v.string()),
        client_filters: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(true), v.literal(false)]),
            ),
            'true',
          ),
        ),
        boost: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(true), v.literal(false)]),
            ),
            'true',
          ),
        ),
        car_location_seller_name: v.optional(v.string()),
        car_location_street: v.optional(v.string()),
        car_location_city: v.optional(v.string()),
        car_location_county: v.optional(v.string()),
        car_location_zip: v.optional(v.string()),
        car_location_latitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        car_location_longitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        price_change: v.optional(v.picklist(['positive', 'negative'])),
        price_change_range: v.optional(v.string()),
        active_inventory_date_range: v.optional(v.string()),
        engine_size: v.optional(v.string()),
        engine_size_range: v.optional(v.string()),
        uvc_id: v.optional(v.string()),
        highway_mpg_range: v.optional(v.string()),
        city_mpg_range: v.optional(v.string()),
        combined_mpg_range: v.optional(v.string()),
        owned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        min_photo_links: v.optional(v.string()),
        min_photo_links_cached: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        zip: v.optional(v.string()),
        include_lease: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_finance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lease_term: v.optional(v.string()),
        lease_down_payment: v.optional(v.string()),
        lease_emp: v.optional(v.string()),
        finance_loan_term: v.optional(v.string()),
        finance_loan_apr: v.optional(v.string()),
        finance_emp: v.optional(v.string()),
        finance_down_payment: v.optional(v.string()),
        finance_down_payment_per: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
        carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
        carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
        year_range: v.optional(v.string()),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        vin: v.optional(v.string()),
        source: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        vins: v.optional(v.string()),
        taxonomy_vins: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        match: v.optional(v.string()),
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
        combined_mpg_range: v.optional(v.string()),
        miles_range: v.optional(v.string()),
        price_range: v.optional(v.string()),
        msrp_range: v.optional(v.string()),
        dom_range: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        first_seen_at_source_range: v.optional(v.string()),
        first_seen_at_mc_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        first_seen_at_source_days: v.optional(v.string()),
        first_seen_at_mc_days: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include_non_vin_listings: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        country: v.optional(
          v.optional(v.picklist(['uk', 'england', 'scotland', 'northan ireland', 'wales']), 'uk'),
        ),
        plot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nodedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        msa_code: v.optional(v.string()),
        dealer_name: v.optional(v.string()),
        dealership_group_name: v.optional(v.string()),
        trim_o: v.optional(v.string()),
        trim_r: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        exclude_certified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fuel_type: v.optional(v.string()),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        photo_links: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        photo_links_cached: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stock_no: v.optional(v.string()),
        sold: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_relevant_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expired: v.optional(v.picklist(['true', 'false'])),
        exclude_dealer_ids: v.optional(v.string()),
        exclude_sources: v.optional(v.string()),
        in_transit: v.optional(v.picklist(['true', 'false'])),
        seating_capacity: v.optional(v.string()),
        insurance_group: v.optional(v.string()),
        vrm: v.optional(v.string()),
        num_owners: v.optional(v.string()),
        variant: v.optional(v.string()),
        postal_code: v.optional(v.string()),
        write_off_category: v.optional(v.string()),
        fca_status: v.optional(v.string()),
        active_inventory_date_range: v.optional(v.string()),
        engine_size_range: v.optional(v.string()),
        price_change_range: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        price_range: v.optional(v.string()),
        miles_range: v.optional(v.string()),
        msrp_range: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        search_text: v.optional(v.string()),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        vin: v.optional(v.string()),
        inventory_type: v.optional(v.picklist(['used', 'new'])),
        stock_no: v.optional(v.string()),
        source: v.optional(v.string()),
        dealer_name: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        exterior_color: v.optional(v.string()),
        interior_color: v.optional(v.string()),
        engine: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        body_type: v.optional(v.string()),
        category: v.optional(v.string()),
        sub_category: v.optional(v.string()),
        hours_used_range: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        zip: v.optional(v.string()),
        msa_code: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        field: v.picklist([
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
        input: v.string(),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        body_type: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        color: v.optional(v.string()),
        engine: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        inventory_type: v.optional(v.picklist(['used', 'new'])),
        ignore_case: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        term_counts: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort_by: v.optional(v.optional(v.picklist(['index', 'count']), 'index')),
        seller_type: v.optional(v.string()),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        facet_min_count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        api_key: v.optional(v.string()),
        price_range: v.optional(v.string()),
        miles_range: v.optional(v.string()),
        msrp_range: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        search_text: v.optional(v.string()),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        vin: v.optional(v.string()),
        taxonomy_vin: v.optional(v.string()),
        inventory_type: v.optional(v.picklist(['used', 'new'])),
        stock_no: v.optional(v.string()),
        source: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        color: v.optional(v.string()),
        body_type: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        cylinders: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        engine: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        zip: v.optional(v.string()),
        msa_code: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        field: v.picklist([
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
        input: v.string(),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        body_type: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        color: v.optional(v.string()),
        engine: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        inventory_type: v.optional(v.picklist(['used', 'new'])),
        ignore_case: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        term_counts: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort_by: v.optional(v.optional(v.picklist(['index', 'count']), 'index')),
        seller_type: v.optional(v.string()),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        facet_min_count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        api_key: v.optional(v.string()),
        price_range: v.optional(v.string()),
        miles_range: v.optional(v.string()),
        msrp_range: v.optional(v.string()),
        year_range: v.optional(v.string()),
        search_text: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        model_o: v.optional(v.string()),
        vin: v.optional(v.string()),
        inventory_type: v.optional(v.picklist(['used', 'new'])),
        stock_no: v.optional(v.string()),
        source: v.optional(v.string()),
        dealer_name: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        exterior_color: v.optional(v.string()),
        interior_color: v.optional(v.string()),
        engine: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        class: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        zip: v.optional(v.string()),
        msa_code: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        slideouts: v.optional(v.string()),
        length_range: v.optional(v.string()),
        length: v.optional(v.string()),
        base_exterior_color: v.optional(v.string()),
        base_interior_color: v.optional(v.string()),
        seating_capacity: v.optional(v.string()),
        fresh_water_capacity: v.optional(v.string()),
        sleeps: v.optional(v.string()),
        cylinders: v.optional(v.string()),
        number_of_awnings: v.optional(v.string()),
        doors: v.optional(v.string()),
        gvwr: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        field: v.picklist([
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
        input: v.string(),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        body_type: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        color: v.optional(v.string()),
        engine: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        inventory_type: v.optional(v.picklist(['used', 'new'])),
        ignore_case: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        term_counts: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort_by: v.optional(v.optional(v.picklist(['index', 'count']), 'index')),
        seller_type: v.optional(v.string()),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        zip: v.optional(v.string()),
        facet_min_count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        api_key: v.optional(v.string()),
        price_range: v.optional(v.string()),
        miles_range: v.optional(v.string()),
        msrp_range: v.optional(v.string()),
        year_range: v.optional(v.string()),
        search_text: v.optional(v.string()),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        vin: v.optional(v.string()),
        source: v.optional(v.string()),
        dealer_name: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        exterior_color: v.optional(v.string()),
        interior_color: v.optional(v.string()),
        engine_size: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        category: v.optional(v.string()),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        county: v.optional(v.string()),
        postal_code: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        rows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
        facet_sort: v.optional(v.optional(v.picklist(['count', 'index']), 'count')),
        stats: v.optional(v.string()),
        last_seen_range: v.optional(v.string()),
        first_seen_range: v.optional(v.string()),
        last_seen_days: v.optional(v.string()),
        first_seen_days: v.optional(v.string()),
        base_exterior_color: v.optional(v.string()),
        base_interior_color: v.optional(v.string()),
        seating_capacity: v.optional(v.string()),
        cylinders: v.optional(v.string()),
        doors: v.optional(v.string()),
        mtplm: v.optional(v.string()),
        sub_category: v.optional(v.string()),
        availability_status: v.optional(v.string()),
        berths: v.optional(v.string()),
        inventory_type: v.optional(v.picklist(['used', 'new'])),
        width_range: v.optional(v.string()),
        exterior_length_range: v.optional(v.string()),
        interior_length_range: v.optional(v.string()),
        drive_type: v.optional(v.string()),
        steering: v.optional(v.string()),
        chassis: v.optional(v.string()),
        transmission: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        field: v.picklist([
          'make',
          'model',
          'trim',
          'body_type',
          'body_subtype',
          'vehicle_type',
          'transmission',
          'drivetrain',
          'fuel_type',
          'engine',
          'engine_size',
          'engine_block',
        ]),
        input: v.string(),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        engine: v.optional(v.string()),
        engine_size: v.optional(v.string()),
        engine_block: v.optional(v.string()),
        ignore_case: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        facet_min_count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        api_key: v.optional(v.string()),
        field: v.string(),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        transmission: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        engine: v.optional(v.string()),
        engine_size: v.optional(v.string()),
        engine_block: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        country: v.optional(v.optional(v.picklist(['us', 'ca']), 'us')),
        car_type: v.optional(v.optional(v.picklist(['new', 'used']), 'used')),
        ymm: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        taxonomy_vin: v.optional(v.string()),
        vin: v.optional(v.string()),
        state: v.optional(v.string()),
        city_state: v.optional(v.string()),
      }),
    )
    .output(DailyStatsSchema),
}

import { oc } from '@orpc/contract'
import * as z from 'zod'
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        dealer_id: z.string().exactOptional(),
        vin: z.string().exactOptional(),
        source: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        in_transit: z.enum(['true', 'false']).exactOptional(),
        seating_capacity: z.string().exactOptional(),
        engine_size_range: z.string().exactOptional(),
        powertrain_type: z.string().exactOptional(),
        min_photo_links: z.string().exactOptional(),
        min_photo_links_cached: z.string().exactOptional(),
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
      z.object({
        vin: z.string().min(10),
        api_key: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
    .input(z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) })),
  postClientConfigureSet: oc
    .route({
      method: 'POST',
      path: '/client/configure/set',
      tags: ['client filters'],
      summary: 'set client filters',
      description: 'set client filters',
      successDescription: 'Successfully set client filters',
    })
    .input(z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) })),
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
      z.object({
        vin: z.string().min(10),
        api_key: z.string().exactOptional(),
        sale_date: z.string().min(8),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        county: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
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
    .input(z.object({ vin: z.string().min(10), api_key: z.string().exactOptional() }))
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
      z.object({
        vin: z.string().min(10),
        api_key: z.string().exactOptional(),
        include_generic: z.stringbool().default(false).exactOptional(),
        force_decode: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ vin: z.string().min(17), api_key: z.string().exactOptional() }))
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
      z.object({
        vrm: z.string(),
        api_key: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_duplicates: z.stringbool().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(z.array(HistoricalListingSchema)),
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
      z.object({
        vin: z.string().min(10),
        api_key: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_duplicates: z.stringbool().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(z.array(HistoricalListingSchema)),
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
      z.object({ listingID: z.string(), imageID: z.string(), api_key: z.string().exactOptional() }),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
        include_relevant_links: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
        include_relevant_links: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
        include_relevant_links: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
      z.object({
        id: z.string(),
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
    .input(z.object({ id: z.string(), api_key: z.string().exactOptional() }))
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
      z.object({
        api_key: z.string().exactOptional(),
        vin: z.string().min(10).exactOptional(),
        exact: z.stringbool().default(false).exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        zip: z.string().exactOptional(),
        msa_code: z.string().exactOptional(),
        debug: z.stringbool().default(false).exactOptional(),
        include_sold: z.stringbool().default(false).exactOptional(),
        country: z.enum(['US', 'CA', 'us', 'ca']).default('US').exactOptional(),
        state: z.string().exactOptional(),
        city: z.string().exactOptional(),
        ymmt: z.string().exactOptional(),
        car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
        lease_term: z.string().exactOptional(),
        lease_down_payment: z.string().exactOptional(),
        lease_emp: z.string().exactOptional(),
        finance_loan_term: z.string().exactOptional(),
        finance_loan_apr: z.string().exactOptional(),
        finance_emp: z.string().exactOptional(),
        finance_down_payment: z.string().exactOptional(),
        finance_down_payment_per: z.string().exactOptional(),
        carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
        carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
        year: z.string().min(4).exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        trim: z.string().exactOptional(),
        dealer_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
        body_type: z.string().exactOptional(),
        body_subtype: z.string().exactOptional(),
        vehicle_type: z.string().exactOptional(),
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
        dealership_group_name: z.string().exactOptional(),
        dom_active_range: z.string().exactOptional(),
        dom_180_range: z.string().exactOptional(),
        fuel_type: z.string().exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        engine_size_range: z.string().exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        state: z.string().exactOptional(),
        city_state: z.string().exactOptional(),
        car_type: z.enum(['new', 'used']),
        country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        vin: z.string().exactOptional(),
        car_type: z.enum(['used', 'new']),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        trim: z.string().exactOptional(),
        is_certified: z.stringbool().exactOptional(),
        carfax_1_owner: z.stringbool().exactOptional(),
        carfax_clean_title: z.stringbool().exactOptional(),
        base_exterior_color: z.string().exactOptional(),
        base_interior_color: z.string().exactOptional(),
        transmission: z.enum(['Manual', 'Automatic']).exactOptional(),
        drivetrain: z.enum(['4WD', 'AWD', 'FWD', 'RWD']).exactOptional(),
        engine_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        engine_block: z.enum(['I', 'V', 'H']).exactOptional(),
        cylinders: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        doors: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        highway_mpg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        city_mpg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        miles: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        zip: z.string().exactOptional(),
        country: z.enum(['us', 'ca']).default('us').exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        vrm: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        variant: z.string().exactOptional(),
        miles: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        postal_code: z.string().exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        vrm: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        trim: z.string().exactOptional(),
        base_exterior_color: z.string().exactOptional(),
        transmission: z.enum(['Manual', 'Automatic']).exactOptional(),
        drivetrain: z.string().exactOptional(),
        engine_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        cylinders: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        doors: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fuel_type: z.string().exactOptional(),
        highway_mpg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        city_mpg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        combined_mpg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
        miles: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        zip: z.string().exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        car_type: z.enum(['new', 'used']).default('used').exactOptional(),
        make: z.string().exactOptional(),
        mm: z.string().exactOptional(),
        ymm: z.string().exactOptional(),
        ymmt: z.string().exactOptional(),
        taxonomy_vin: z.string().exactOptional(),
        state: z.string().exactOptional(),
        city_state: z.string().exactOptional(),
        vin: z.string().exactOptional(),
        country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
        listing_ids: z
          .array(z.string().meta({ description: 'MC active listing id' }))
          .exactOptional(),
        ranking_criteria: z.object({}).exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        api_key: z.string().exactOptional(),
        field: z.enum([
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
        engine: z.string().exactOptional(),
        engine_size: z.string().exactOptional(),
        engine_block: z.string().exactOptional(),
        ignore_case: z.stringbool().default(true).exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        field: z.string(),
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
        engine: z.string().exactOptional(),
        engine_size: z.string().exactOptional(),
        engine_block: z.string().exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        country: z.enum(['us', 'ca']).default('us').exactOptional(),
        car_type: z.enum(['new', 'used']).default('used').exactOptional(),
        ymm: z.string().exactOptional(),
        ymmt: z.string().exactOptional(),
        taxonomy_vin: z.string().exactOptional(),
        vin: z.string().exactOptional(),
        state: z.string().exactOptional(),
        city_state: z.string().exactOptional(),
      }),
    )
    .output(DailyStatsSchema),
}

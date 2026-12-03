import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV1DonationsCarbonCalculate = os
  .route({
    method: 'GET',
    path: '/api/v1/donations/carbon_calculate',
    summary: 'Calculate shipping carbon offset',
    description:
      'Calculates the donation amount (to CarbonFund 501\\(c\\)3) needed to offset a physical shipment. This calculation depends on the weight, primary transportation method, and distance of the shipment. Provide the distance of the shipment using the origin and destination address, or directly with the number of miles. For convenience, this endpoint also returns the id of the nonprofit CarbonFund, for making a subsequent donation to. See the [Carbon offsets guide](/recipes/carbon-offsets/) for more on using this endpoint.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      origin_address: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      destination_address: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      distance_mi: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      weight_lb: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      transportation_method: v.optional(v.picklist(['air', 'truck', 'rail', 'sea'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DonationsCarbonStats = os
  .route({
    method: 'GET',
    path: '/api/v1/donations/carbon_stats',
    summary: 'Retrieve carbon offset stats',
    description:
      'Measures your carbon offset impact in relatable terms. Provide the id of a donation to CarbonFund to see stats about that specific donation. If you omit the donation id, this endpoint returns aggregate stats for all of your CarbonFund donations.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DonationsCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/donations/create',
    summary: 'Create a donation',
    description:
      'Creates a donation to any nonprofit. CHANGE keeps track of your donations, bills you at the end of the month, and handles the nonprofit payouts for you.',
    successDescription: 'Donation successful',
  })
  .input(
    v.object({
      amount: v.string(),
      nonprofit_id: v.string(),
      funding_source: v.picklist(['merchant', 'customer']),
      zip_code: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DonationsCryptoCalculate = os
  .route({
    method: 'GET',
    path: '/api/v1/donations/crypto_calculate',
    summary: 'Calculate crypto carbon offset',
    description:
      'Calculates the donation amount (to CarbonFund 501\\(c\\)3) needed to offset a cryptocurrency transaction. For convenience, this endpoint also returns the id of the nonprofit CarbonFund, for making a subsequent donation to. See the [Carbon offsets guide](/recipes/carbon-offsets/) for more on using this endpoint.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      currency: v.picklist(['eth', 'btc']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DonationsIndex = os
  .route({
    method: 'GET',
    path: '/api/v1/donations/index',
    summary: 'List your donations',
    description:
      "Retrieves a list of donations you've previously made. The donations are returned in order of creation, with the most recent donations appearing first. This endpoint is paginated.",
    successDescription: 'successful',
  })
  .input(
    v.object({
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DonationsShow = os
  .route({
    method: 'GET',
    path: '/api/v1/donations/show',
    summary: 'Retrieve a donation',
    description: "Retrieves the details of a donation you've previously made.",
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NonprofitsList = os
  .route({
    method: 'GET',
    path: '/api/v1/nonprofits/list',
    summary: 'Search a nonprofit',
    description:
      'Retrieves a list of nonprofits whose names match the provided name. This endpoint is paginated.',
    successDescription: 'List successful',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NonprofitsShow = os
  .route({
    method: 'GET',
    path: '/api/v1/nonprofits/show',
    summary: 'Show a nonprofit',
    description: 'Retrieves information for a nonprofit.',
    successDescription: 'Show successful',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

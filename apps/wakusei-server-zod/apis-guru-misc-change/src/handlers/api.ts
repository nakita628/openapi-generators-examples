import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      origin_address: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      destination_address: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      distance_mi: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      weight_lb: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      transportation_method: z.enum(['air', 'truck', 'rail', 'sea']).exactOptional(),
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
    z.object({
      id: z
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
    z.object({
      amount: z.string(),
      nonprofit_id: z.string(),
      funding_source: z.enum(['merchant', 'customer']),
      zip_code: z.string().exactOptional(),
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
    z.object({
      count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      currency: z.enum(['eth', 'btc']),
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
    z.object({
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DonationsShow = os
  .route({
    method: 'GET',
    path: '/api/v1/donations/show',
    summary: 'Retrieve a donation',
    description: "Retrieves the details of a donation you've previously made.",
    successDescription: 'successful',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      name: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NonprofitsShow = os
  .route({
    method: 'GET',
    path: '/api/v1/nonprofits/show',
    summary: 'Show a nonprofit',
    description: 'Retrieves information for a nonprofit.',
    successDescription: 'Show successful',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

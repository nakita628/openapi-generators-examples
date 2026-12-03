import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'origin_address?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'destination_address?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'distance_mi?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      weight_lb: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'transportation_method?': type("'air' | 'truck' | 'rail' | 'sea'"),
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
    type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      amount: type('string'),
      nonprofit_id: type('string'),
      funding_source: type("'merchant' | 'customer'"),
      'zip_code?': type('string'),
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
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      currency: type("'eth' | 'btc'"),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ id: type('string') }))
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
    type({
      'name?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

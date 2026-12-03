import { os } from '@orpc/server'
import * as z from 'zod'

export const getCountry = os
  .route({
    method: 'GET',
    path: '/{country}',
    tags: ['Tanzania regions'],
    summary: 'Returns all regions present in Tanzania',
    description: 'Fetches all regions present in Tanzania and then return a response as json',
    successDescription: 'Successful response',
  })
  .input(z.object({ country: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCountryRegion = os
  .route({
    method: 'GET',
    path: '/{country}/{region}',
    tags: ['Districts in region'],
    summary: 'Returns all districts in region',
    description: 'Returns a post code and all districts in a specified region',
    successDescription: 'Successful response',
  })
  .input(z.object({ country: z.string(), region: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCountryRegionDistrict = os
  .route({
    method: 'GET',
    path: '/{country}/{region}/{district}',
    tags: ['Wards in a district'],
    summary: 'Returns all wards in a district',
    description: 'Returns all wards in a  specified district and district postcode',
    successDescription: 'Successful response',
  })
  .input(z.object({ country: z.string(), region: z.string(), district: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCountryRegionDistrictWard = os
  .route({
    method: 'GET',
    path: '/{country}/{region}/{district}/{ward}',
    tags: ['Streets in a ward'],
    summary: 'Returns all streets in a ward',
    description: 'Returns all streets in a specified ward and ward postcode',
    successDescription: 'Successful response',
  })
  .input(
    z.object({ country: z.string(), region: z.string(), district: z.string(), ward: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCountryRegionDistrictWardStreet = os
  .route({
    method: 'GET',
    path: '/{country}/{region}/{district}/{ward}/{street}',
    tags: ['neighborhood in a street'],
    summary: 'Returns all neighborhood in a street',
    description: 'Returns all neighborhood in a specified street',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      country: z.string(),
      region: z.string(),
      district: z.string(),
      ward: z.string(),
      street: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getCountry: oc
    .route({
      method: 'GET',
      path: '/{country}',
      tags: ['Tanzania regions'],
      summary: 'Returns all regions present in Tanzania',
      description: 'Fetches all regions present in Tanzania and then return a response as json',
      successDescription: 'Successful response',
    })
    .input(v.object({ country: v.string() })),
  getCountryRegion: oc
    .route({
      method: 'GET',
      path: '/{country}/{region}',
      tags: ['Districts in region'],
      summary: 'Returns all districts in region',
      description: 'Returns a post code and all districts in a specified region',
      successDescription: 'Successful response',
    })
    .input(v.object({ country: v.string(), region: v.string() })),
  getCountryRegionDistrict: oc
    .route({
      method: 'GET',
      path: '/{country}/{region}/{district}',
      tags: ['Wards in a district'],
      summary: 'Returns all wards in a district',
      description: 'Returns all wards in a  specified district and district postcode',
      successDescription: 'Successful response',
    })
    .input(v.object({ country: v.string(), region: v.string(), district: v.string() })),
  getCountryRegionDistrictWard: oc
    .route({
      method: 'GET',
      path: '/{country}/{region}/{district}/{ward}',
      tags: ['Streets in a ward'],
      summary: 'Returns all streets in a ward',
      description: 'Returns all streets in a specified ward and ward postcode',
      successDescription: 'Successful response',
    })
    .input(
      v.object({ country: v.string(), region: v.string(), district: v.string(), ward: v.string() }),
    ),
  getCountryRegionDistrictWardStreet: oc
    .route({
      method: 'GET',
      path: '/{country}/{region}/{district}/{ward}/{street}',
      tags: ['neighborhood in a street'],
      summary: 'Returns all neighborhood in a street',
      description: 'Returns all neighborhood in a specified street',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        country: v.string(),
        region: v.string(),
        district: v.string(),
        ward: v.string(),
        street: v.string(),
      }),
    ),
}

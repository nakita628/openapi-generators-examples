import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ForecastSchema,
  LocationWithModeSchema,
  LocationWithSuccessSchema,
  OCSMetaSchema,
  SuccessSchema,
} from '../components'

export const putOcsV2PhpAppsWeatherStatusApiV1Mode = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/weather_status/api/v1/mode',
    tags: ['weather_status'],
    summary:
      'Change the weather status mode. There are currently 2 modes: - ask the browser - use the user defined address',
    successDescription: 'Weather status mode updated',
  })
  .input(
    type({
      mode: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('New mode'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: SuccessSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsWeatherStatusApiV1UsePersonal = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/weather_status/api/v1/use-personal',
    tags: ['weather_status'],
    summary: 'Try to use the address set in user personal settings as weather location',
    successDescription: 'Address updated',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWeatherStatusApiV1Location = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/weather_status/api/v1/location',
    tags: ['weather_status'],
    summary: 'Get stored user location',
    successDescription: 'Location returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithModeSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsWeatherStatusApiV1Location = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/weather_status/api/v1/location',
    tags: ['weather_status'],
    summary:
      'Set address and resolve it to get coordinates or directly set coordinates and get address with reverse geocoding',
    successDescription: 'Location updated',
  })
  .input(
    type({
      'address?': type('string | null').describe('Any approximative or exact address'),
      'lat?': type('number | null').describe('Latitude in decimal degree format'),
      'lon?': type('number | null').describe('Longitude in decimal degree format'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWeatherStatusApiV1Forecast = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/weather_status/api/v1/forecast',
    tags: ['weather_status'],
    summary: 'Get forecast for current location',
    successDescription: 'Forecast returned',
  })
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(type(ForecastSchema).array()).or(type({ error: 'string' })),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWeatherStatusApiV1Favorites = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    tags: ['weather_status'],
    summary: 'Get favorites list',
    successDescription: 'Favorites returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsWeatherStatusApiV1Favorites = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    tags: ['weather_status'],
    summary: 'Set favorites list',
    successDescription: 'Favorites updated',
  })
  .input(type({ favorites: type('string[]').describe('Favorite addresses') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: SuccessSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

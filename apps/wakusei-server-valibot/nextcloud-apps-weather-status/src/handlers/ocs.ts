import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      mode: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('New mode'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: SuccessSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsWeatherStatusApiV1UsePersonal = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/weather_status/api/v1/use-personal',
    tags: ['weather_status'],
    summary: 'Try to use the address set in user personal settings as weather location',
    successDescription: 'Address updated',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWeatherStatusApiV1Location = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/weather_status/api/v1/location',
    tags: ['weather_status'],
    summary: 'Get stored user location',
    successDescription: 'Location returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: LocationWithModeSchema }) }))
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
    v.partial(
      v.object({
        address: v.pipe(
          v.nullable(v.string()),
          v.description('Any approximative or exact address'),
        ),
        lat: v.pipe(v.nullable(v.number()), v.description('Latitude in decimal degree format')),
        lon: v.pipe(v.nullable(v.number()), v.description('Longitude in decimal degree format')),
      }),
    ),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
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
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.union([v.array(ForecastSchema), v.object({ error: v.string() })]),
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
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsWeatherStatusApiV1Favorites = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    tags: ['weather_status'],
    summary: 'Set favorites list',
    successDescription: 'Favorites updated',
  })
  .input(v.object({ favorites: v.pipe(v.array(v.string()), v.description('Favorite addresses')) }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: SuccessSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

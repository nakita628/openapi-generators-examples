import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ForecastSchema,
  LocationWithModeSchema,
  LocationWithSuccessSchema,
  OCSMetaSchema,
  SuccessSchema,
} from './components'

export const contract = {
  putOcsV2PhpAppsWeatherStatusApiV1Mode: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/weather_status/api/v1/mode',
      tags: ['weather_status'],
      summary:
        'Change the weather status mode. There are currently 2 modes: - ask the browser - use the user defined address',
      successDescription: 'Weather status mode updated',
    })
    .input(
      z.object({
        mode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New mode' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SuccessSchema }) })),
  putOcsV2PhpAppsWeatherStatusApiV1UsePersonal: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/weather_status/api/v1/use-personal',
      tags: ['weather_status'],
      summary: 'Try to use the address set in user personal settings as weather location',
      successDescription: 'Address updated',
    })
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) })),
  getOcsV2PhpAppsWeatherStatusApiV1Location: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/weather_status/api/v1/location',
      tags: ['weather_status'],
      summary: 'Get stored user location',
      successDescription: 'Location returned',
    })
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithModeSchema }) })),
  putOcsV2PhpAppsWeatherStatusApiV1Location: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/weather_status/api/v1/location',
      tags: ['weather_status'],
      summary:
        'Set address and resolve it to get coordinates or directly set coordinates and get address with reverse geocoding',
      successDescription: 'Location updated',
    })
    .input(
      z.object({
        address: z
          .string()
          .nullable()
          .meta({ description: 'Any approximative or exact address' })
          .exactOptional(),
        lat: z
          .number()
          .nullable()
          .meta({ description: 'Latitude in decimal degree format' })
          .exactOptional(),
        lon: z
          .number()
          .nullable()
          .meta({ description: 'Longitude in decimal degree format' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) })),
  getOcsV2PhpAppsWeatherStatusApiV1Forecast: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/weather_status/api/v1/forecast',
      tags: ['weather_status'],
      summary: 'Get forecast for current location',
      successDescription: 'Forecast returned',
    })
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.xor([z.array(ForecastSchema), z.object({ error: z.string() })]),
        }),
      }),
    ),
  getOcsV2PhpAppsWeatherStatusApiV1Favorites: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/weather_status/api/v1/favorites',
      tags: ['weather_status'],
      summary: 'Get favorites list',
      successDescription: 'Favorites returned',
    })
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) })),
  putOcsV2PhpAppsWeatherStatusApiV1Favorites: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/weather_status/api/v1/favorites',
      tags: ['weather_status'],
      summary: 'Set favorites list',
      successDescription: 'Favorites updated',
    })
    .input(z.object({ favorites: z.array(z.string()).meta({ description: 'Favorite addresses' }) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SuccessSchema }) })),
}

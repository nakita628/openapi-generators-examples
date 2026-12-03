import { os } from '@orpc/server'
import * as v from 'valibot'
import { ForecastTypeSettingPublicResponseSchema } from '../components'

export const getForecastSettings202609ForecastTypes = os
  .route({
    method: 'GET',
    path: '/forecast-settings/2026-09/forecast-types',
    tags: ['Basic'],
    summary: 'Retrieve forecast types',
    description:
      'Returns all forecast types configured for the portal. Forecast types define which properties are used to calculate forecasts. This endpoint is useful for retrieving the different forecast configurations available in your HubSpot account, allowing you to understand how forecasts are generated based on various properties.',
    successDescription: 'successful operation',
  })
  .output(ForecastTypeSettingPublicResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForecastSettings202609ForecastTypesForecastTypeId = os
  .route({
    method: 'GET',
    path: '/forecast-settings/2026-09/forecast-types/{forecastTypeId}',
    tags: ['Basic'],
    summary: 'Retrieve a forecast type',
    description:
      'Retrieve a specific forecast type by its ID from the HubSpot account. This endpoint is useful for accessing detailed information about a particular forecast type, which defines the properties used in forecasting calculations.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      forecastTypeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(ForecastTypeSettingPublicResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

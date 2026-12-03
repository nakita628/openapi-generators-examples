import { os } from '@orpc/server'
import * as z from 'zod'

export const getGeoIP = os
  .route({
    method: 'GET',
    path: '/GeoIP',
    description: 'GeoIP endpoint: Returns the geolocation data of the visitor.',
  })
  .input(
    z.object({
      key: z
        .string()
        .meta({
          examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
          externalDocs: {
            description: 'Greip API - Authentication',
            url: 'https://docs.greip.io/get-started/authentication',
          },
        }),
      params: z
        .string()
        .meta({
          examples: ['currency'],
          externalDocs: {
            description: 'Greip API - Custom Modules Response',
            url: 'https://docs.greip.io/options/custom-modules-response',
          },
        })
        .exactOptional(),
      lang: z
        .string()
        .meta({
          examples: ['AR'],
          externalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        })
        .exactOptional(),
      format: z
        .string()
        .meta({
          examples: ['XML'],
          externalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

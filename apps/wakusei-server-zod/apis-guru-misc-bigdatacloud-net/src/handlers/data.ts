import { os } from '@orpc/server'
import * as z from 'zod'

export const getDataIpGeolocationFull = os
  .route({
    method: 'GET',
    path: '/data/ip-geolocation-full',
    summary: 'IP Geolocation with Confidence Area and Hazard Report API',
    description:
      'This API returns additional security hazard report in addition to confidence area and locality information.',
  })
  .input(
    z.object({
      ip: z
        .string()
        .meta({ examples: ['193.114.112.122'] })
        .exactOptional(),
      localityLanguage: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
      key: z
        .string()
        .meta({ examples: ['{{API KEY}}'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataIpGeolocationWithConfidence = os
  .route({
    method: 'GET',
    path: '/data/ip-geolocation-with-confidence',
    summary: 'IP Geolocation with Confidence Area API',
    description:
      'Returns list of geocoordinates which represents estimated geolocation confidence area.',
  })
  .input(
    z.object({
      ip: z
        .string()
        .meta({ examples: ['193.114.112.122'] })
        .exactOptional(),
      localityLanguage: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
      key: z
        .string()
        .meta({ examples: ['{{API KEY}}'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

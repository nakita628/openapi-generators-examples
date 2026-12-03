import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDataIpGeolocationFull = os
  .route({
    method: 'GET',
    path: '/data/ip-geolocation-full',
    summary: 'IP Geolocation with Confidence Area and Hazard Report API',
    description:
      'This API returns additional security hazard report in addition to confidence area and locality information.',
  })
  .input(
    v.object({
      ip: v.optional(v.pipe(v.string(), v.metadata({ examples: ['193.114.112.122'] }))),
      localityLanguage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{API KEY}}'] }))),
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
    v.object({
      ip: v.optional(v.pipe(v.string(), v.metadata({ examples: ['193.114.112.122'] }))),
      localityLanguage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{API KEY}}'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

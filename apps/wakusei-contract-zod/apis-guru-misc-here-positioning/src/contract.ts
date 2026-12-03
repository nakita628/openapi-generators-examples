import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ApiHealthStatusSchema,
  ApiVersionSchema,
  CdmaSchema,
  ClientInfoSchema,
  GsmSchema,
  LteSchema,
  PositionLocateSchema,
  TdscdmaSchema,
  WcdmaSchema,
  WlanLocateSchema,
} from './components'

export const contract = {
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['API Information'],
      summary: 'Service health',
      description: 'Tests basic health of the service',
      successDescription: 'Health status',
    })
    .output(ApiHealthStatusSchema),
  postLocate: oc
    .route({
      method: 'POST',
      path: '/locate',
      tags: ['Location'],
      summary: 'Location query',
      description:
        'Request WGS-84 compliant geocoordinates for a location based on 2G/3G/4G cell and/or WLAN measurements.',
      successDescription:
        'Request processed successfully and a WGS-84 compliant geocoordinate location estimate was included in the response.',
    })
    .input(
      z.object({
        confidence: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(50).max(99),
          )
          .default(68)
          .exactOptional(),
        fallback: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['any', 'area', 'singleWifi'])),
            ),
          )
          .exactOptional(),
        desired: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('altitude')),
            ),
          )
          .exactOptional(),
        required: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('altitude')),
            ),
          )
          .exactOptional(),
        cdma: z
          .array(CdmaSchema)
          .min(1)
          .max(16)
          .meta({ description: 'CDMA cells (CDMA2000)' })
          .exactOptional(),
        client: ClientInfoSchema.exactOptional(),
        gsm: z
          .array(GsmSchema)
          .min(1)
          .max(16)
          .meta({ description: 'GSM cells (GERAN)' })
          .exactOptional(),
        lte: z
          .array(LteSchema)
          .min(1)
          .max(16)
          .meta({ description: 'LTE cells (E-UTRA, 4G)' })
          .exactOptional(),
        tdscdma: z
          .array(TdscdmaSchema)
          .min(1)
          .max(16)
          .meta({ description: 'TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)' })
          .exactOptional(),
        wcdma: z
          .array(WcdmaSchema)
          .min(1)
          .max(16)
          .meta({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' })
          .exactOptional(),
        wlan: z
          .array(WlanLocateSchema)
          .min(1)
          .max(256)
          .meta({
            description:
              'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ location: PositionLocateSchema })
        .meta({ description: 'Object wrapper for the response to a location request.' }),
    ),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['API Information'],
      summary: 'API version',
      description: 'Retrieves API Specification version information',
      successDescription: 'Version of API',
    })
    .output(ApiVersionSchema),
}

import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        confidence: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 50, maximum: 99 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(50),
                v.maxValue(99),
              ),
              '68',
            ),
            v.metadata({ default: 68 }),
          ),
        ),
        fallback: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['any', 'area', 'singleWifi'])),
          ),
        ),
        desired: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('altitude')),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('altitude')),
          ),
        ),
        cdma: v.optional(
          v.pipe(
            v.pipe(v.array(CdmaSchema), v.minLength(1), v.maxLength(16)),
            v.description('CDMA cells (CDMA2000)'),
          ),
        ),
        client: v.optional(ClientInfoSchema),
        gsm: v.optional(
          v.pipe(
            v.pipe(v.array(GsmSchema), v.minLength(1), v.maxLength(16)),
            v.description('GSM cells (GERAN)'),
          ),
        ),
        lte: v.optional(
          v.pipe(
            v.pipe(v.array(LteSchema), v.minLength(1), v.maxLength(16)),
            v.description('LTE cells (E-UTRA, 4G)'),
          ),
        ),
        tdscdma: v.optional(
          v.pipe(
            v.pipe(v.array(TdscdmaSchema), v.minLength(1), v.maxLength(16)),
            v.description('TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)'),
          ),
        ),
        wcdma: v.optional(
          v.pipe(
            v.pipe(v.array(WcdmaSchema), v.minLength(1), v.maxLength(16)),
            v.description('WCDMA cells (UTRA-FDD, 3G UMTS)'),
          ),
        ),
        wlan: v.optional(
          v.pipe(
            v.pipe(v.array(WlanLocateSchema), v.minLength(1), v.maxLength(256)),
            v.description(
              'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ location: PositionLocateSchema }),
        v.description('Object wrapper for the response to a location request.'),
      ),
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

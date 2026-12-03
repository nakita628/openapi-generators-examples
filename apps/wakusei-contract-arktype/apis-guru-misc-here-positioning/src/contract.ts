import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'confidence?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 50 & number.integer <= 99'),
        'fallback?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'any' | 'area' | 'singleWifi'").array(),
          ),
        ),
        'desired?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'altitude'[]"),
        ),
        'required?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'altitude'[]"),
        ),
        'cdma?': type(type(CdmaSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('CDMA cells (CDMA2000)'),
        'client?': ClientInfoSchema,
        'gsm?': type(type(GsmSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('GSM cells (GERAN)'),
        'lte?': type(type(LteSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('LTE cells (E-UTRA, 4G)'),
        'tdscdma?': type(type(TdscdmaSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)'),
        'wcdma?': type(type(WcdmaSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('WCDMA cells (UTRA-FDD, 3G UMTS)'),
        'wlan?': type(type(WlanLocateSchema).array())
          .and(type('1 <= unknown[] <= 256'))
          .describe(
            'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
          ),
      }),
    )
    .output(
      type({ location: PositionLocateSchema }).describe(
        'Object wrapper for the response to a location request.',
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

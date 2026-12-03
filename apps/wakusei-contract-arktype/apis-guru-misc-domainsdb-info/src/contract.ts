import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  APIKeyInfoSchema,
  SearchResultsSchema,
  UpdateModelSchema,
  ZoneInfoSchema,
  ZoneStatsSchema,
} from './components'

export const contract = {
  getDomainsSearch: oc
    .route({
      method: 'GET',
      path: '/domains/search',
      tags: ['domains/'],
      summary: 'Domains Database Search',
      successDescription: 'Success',
    })
    .input(
      type({
        'api_key?': type('string'),
        'date?': type('string'),
        'page?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': type('string'),
        'zone?': type('string'),
        'country?': type('string'),
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': type('string'),
        'NS?': type('string'),
        'CNAME?': type('string'),
        'MX?': type('string'),
        'TXT?': type('string'),
      }),
    )
    .output(SearchResultsSchema),
  getDomainsTldZoneId: oc
    .route({
      method: 'GET',
      path: '/domains/tld/{zone_id}',
      tags: ['domains/'],
      summary: 'Get TLD records',
      successDescription: 'Success',
    })
    .input(
      type({
        zone_id: type('string'),
        'api_key?': type('string'),
        'date?': type('string'),
        'page?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': type('string'),
        'country?': type('string'),
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': type('string'),
        'NS?': type('string'),
        'CNAME?': type('string'),
        'MX?': type('string'),
        'TXT?': type('string'),
      }),
    )
    .output(SearchResultsSchema),
  getDomainsTldZoneIdDownload: oc
    .route({
      method: 'GET',
      path: '/domains/tld/{zone_id}/download',
      tags: ['domains/'],
      summary: 'Download Whole Dataset for TLD',
    })
    .input(type({ zone_id: type('string'), 'api_key?': type('string'), 'date?': type('string') })),
  getDomainsTldZoneIdSearch: oc
    .route({
      method: 'GET',
      path: '/domains/tld/{zone_id}/search',
      tags: ['domains/'],
      summary: 'Domains Search for TLD',
      successDescription: 'Success',
    })
    .input(
      type({
        zone_id: type('string'),
        'api_key?': type('string'),
        'date?': type('string'),
        'page?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': type('string'),
        'country?': type('string'),
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': type('string'),
        'NS?': type('string'),
        'CNAME?': type('string'),
        'MX?': type('string'),
        'TXT?': type('string'),
      }),
    )
    .output(SearchResultsSchema),
  getDomainsUpdatesAdded: oc
    .route({
      method: 'GET',
      path: '/domains/updates/added',
      tags: ['domains/'],
      summary: 'Get added domains, latest if date not specified',
      successDescription: 'Success',
    })
    .input(
      type({
        'api_key?': type('string'),
        'date?': type('string'),
        'page?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SearchResultsSchema),
  getDomainsUpdatesAddedDownload: oc
    .route({
      method: 'GET',
      path: '/domains/updates/added/download',
      tags: ['domains/'],
      summary: 'Download added domains, latest if date not specified',
    })
    .input(type({ 'api_key?': type('string'), 'date?': type('string') })),
  getDomainsUpdatesDeleted: oc
    .route({
      method: 'GET',
      path: '/domains/updates/deleted',
      tags: ['domains/'],
      summary: 'Get deleted domains, latest if date not specified',
      successDescription: 'Success',
    })
    .input(
      type({
        'api_key?': type('string'),
        'date?': type('string'),
        'page?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SearchResultsSchema),
  getDomainsUpdatesDeletedDownload: oc
    .route({
      method: 'GET',
      path: '/domains/updates/deleted/download',
      tags: ['domains/'],
      summary: 'Download deleted domains, latest if date not specified',
    })
    .input(type({ 'api_key?': type('string'), 'date?': type('string') })),
  getDomainsUpdatesList: oc
    .route({
      method: 'GET',
      path: '/domains/updates/list',
      tags: ['domains/'],
      summary: 'List of updates',
      successDescription: 'Success',
    })
    .input(type({ 'api_key?': type('string') }))
    .output(UpdateModelSchema),
  getInfoApi: oc
    .route({ method: 'GET', path: '/info/api', tags: ['info/'], successDescription: 'Success' })
    .input(type({ 'api_key?': type('string') }))
    .output(APIKeyInfoSchema),
  getInfoStat: oc
    .route({
      method: 'GET',
      path: '/info/stat/',
      tags: ['info/'],
      summary: 'Returns overall stagtistics',
      successDescription: 'Success',
    })
    .input(
      type({
        'page?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ZoneStatsSchema).array()),
  getInfoStatZone: oc
    .route({
      method: 'GET',
      path: '/info/stat/{zone}',
      tags: ['info/'],
      summary: 'Returns statistics for specific zone',
      successDescription: 'Success',
    })
    .input(
      type({
        zone: type('string'),
        'page?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ZoneStatsSchema),
  getInfoTld: oc
    .route({
      method: 'GET',
      path: '/info/tld/',
      tags: ['info/'],
      summary: 'Returns overall Tld info',
      successDescription: 'Success',
    })
    .output(type(ZoneInfoSchema).array()),
  getInfoTldZone: oc
    .route({
      method: 'GET',
      path: '/info/tld/{zone}',
      tags: ['info/'],
      summary: 'Returns statistics for specific zone',
      successDescription: 'Success',
    })
    .input(
      type({
        zone: type('string'),
        'page?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ZoneInfoSchema),
}

import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        zone: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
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
      z.object({
        zone_id: z.string(),
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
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
    .input(
      z.object({
        zone_id: z.string(),
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
      }),
    ),
  getDomainsTldZoneIdSearch: oc
    .route({
      method: 'GET',
      path: '/domains/tld/{zone_id}/search',
      tags: ['domains/'],
      summary: 'Domains Search for TLD',
      successDescription: 'Success',
    })
    .input(
      z.object({
        zone_id: z.string(),
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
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
    .input(z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() })),
  getDomainsUpdatesDeleted: oc
    .route({
      method: 'GET',
      path: '/domains/updates/deleted',
      tags: ['domains/'],
      summary: 'Get deleted domains, latest if date not specified',
      successDescription: 'Success',
    })
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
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
    .input(z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() })),
  getDomainsUpdatesList: oc
    .route({
      method: 'GET',
      path: '/domains/updates/list',
      tags: ['domains/'],
      summary: 'List of updates',
      successDescription: 'Success',
    })
    .input(z.object({ api_key: z.string().exactOptional() }))
    .output(UpdateModelSchema),
  getInfoApi: oc
    .route({ method: 'GET', path: '/info/api', tags: ['info/'], successDescription: 'Success' })
    .input(z.object({ api_key: z.string().exactOptional() }))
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
      z.object({
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    )
    .output(z.array(ZoneStatsSchema)),
  getInfoStatZone: oc
    .route({
      method: 'GET',
      path: '/info/stat/{zone}',
      tags: ['info/'],
      summary: 'Returns statistics for specific zone',
      successDescription: 'Success',
    })
    .input(
      z.object({
        zone: z.string(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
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
    .output(z.array(ZoneInfoSchema)),
  getInfoTldZone: oc
    .route({
      method: 'GET',
      path: '/info/tld/{zone}',
      tags: ['info/'],
      summary: 'Returns statistics for specific zone',
      successDescription: 'Success',
    })
    .input(
      z.object({
        zone: z.string(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    )
    .output(ZoneInfoSchema),
}
